// Textures and geometry stay shared with the GLB. Only runtime material copies are edited.
function prepareAvatarMaterials(model) {
  const copies = new Map();
  const editable = [];
  function copyMaterial(source) {
    if (!source.isMeshStandardMaterial) return source;
    if (copies.has(source)) return copies.get(source);

    const material = source.clone();
    copies.set(source, material);
    const eye = /(?:\b(?:eyes?|iris|pupils?|cornea)\b|眼睛|虹膜|瞳孔)/i.test(
      source.name.replace(/[_-]/g, ' ')
    );
    const reflection = { value: 0 };
    // Keep the room's existing bounce and display conversion in both comparison modes.
    material.onBeforeCompile = shader => {
      shader.uniforms.avatarHemisphereReflection = reflection;
      shader.fragmentShader = 'uniform float avatarHemisphereReflection;\n' + shader.fragmentShader
        .replace('#include <lights_fragment_maps>', `#include <lights_fragment_maps>
          #if !defined(USE_ENVMAP) && NUM_HEMI_LIGHTS > 0 && defined(RE_IndirectSpecular)
            // With no reflection map in this room, approximate broad sky/floor
            // reflections from its live hemisphere light, through the native PBR BRDF.
            vec3 ray = reflect(-geometry.viewDir, geometry.normal);
            ray = mix(ray, geometry.normal, material.roughness * material.roughness);
            radiance += avatarHemisphereReflection * getHemisphereLightIrradiance(hemisphereLights[0], ray);
          #endif`)
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
          reflectedLight.indirectDiffuse += diffuseColor.rgb * vec3(.16, .143, .128);`)
        .replace('#include <encodings_fragment>', 'gl_FragColor = LinearTosRGB(gl_FragColor);');
    };
    if (!eye) editable.push({ source, material, reflection });
    return material;
  }

  model.traverse(mesh => {
    if (mesh.isMesh) mesh.material = Array.isArray(mesh.material)
      ? mesh.material.map(copyMaterial) : copyMaterial(mesh.material);
  });

  function setMap(entry, key, enabled) {
    const next = enabled ? entry.source[key] : null;
    if (entry.material[key] !== next) {
      entry.material[key] = next;
      entry.material.needsUpdate = true;
    }
  }
  function preset(original) {
    for (const entry of editable) {
      const { source, material, reflection } = entry;
      material.roughness = original ? source.roughness : 0.75;
      material.metalness = original ? source.metalness : 0;
      material.envMapIntensity = original ? source.envMapIntensity : 0.3;
      reflection.value = original ? 0 : material.envMapIntensity;
      material.normalScale.copy(source.normalScale).multiplyScalar(original ? 1 : 0.5);
      if ('clearcoat' in source) material.clearcoat = original ? source.clearcoat : 0;
      if ('specularIntensity' in source) material.specularIntensity = original ? source.specularIntensity : 0.35;
      setMap(entry, 'roughnessMap', true);
      setMap(entry, 'metalnessMap', true);
    }
  }
  function change(key, value) {
    for (const entry of editable) {
      const { material, source, reflection } = entry;
      if (key === 'normalScale') material.normalScale.copy(source.normalScale).multiplyScalar(value);
      else if (key === 'roughnessMap' || key === 'metalnessMap') setMap(entry, key, value);
      else if (key in material) {
        material[key] = value;
        if (key === 'envMapIntensity') reflection.value = value;
      }
    }
  }
  preset(false);
  return { editable, preset, change };
}

function showAvatarMaterialPanel(controller) {
  const { hostname, search } = window.location;
  if (!['localhost', '127.0.0.1', '[::1]'].includes(hostname) ||
      new URLSearchParams(search).get('materials') !== '1' || !controller.editable.length) return;

  const { material, source } = controller.editable[0];
  const panel = document.createElement('details');
  panel.id = 'avatar-material-panel';
  panel.open = true;
  panel.innerHTML = '<summary>角色材质</summary><div class="material-controls"></div>';
  const controls = panel.querySelector('.material-controls');
  const refresh = [];
  function slider(key, text, max) {
    const label = document.createElement('label');
    label.className = 'material-range';
    label.innerHTML = '<span></span><output></output><input type="range" min="0" step="0.01">';
    label.firstElementChild.textContent = text;
    const input = label.querySelector('input');
    const output = label.querySelector('output');
    input.max = max;
    input.setAttribute('aria-label', text);
    function show(value) {
      input.value = value;
      output.value = Number(value).toFixed(2);
    }
    input.oninput = () => {
      controller.change(key, input.valueAsNumber);
      show(input.valueAsNumber);
    };
    refresh.push(original => show(key === 'normalScale' ? (original ? 1 : 0.5) : material[key]));
    controls.append(label);
  }
  slider('roughness', '粗糙度', 1);
  slider('metalness', '金属度', 1);
  slider('envMapIntensity', '环境反射强度', 2);
  if (source.normalMap) slider('normalScale', '法线强度倍率', 2);
  if ('specularIntensity' in source) slider('specularIntensity', '镜面反射强度', 1);

  for (const [key, text] of [['roughnessMap', '粗糙度贴图'], ['metalnessMap', '金属度贴图']]) {
    if (!source[key]) continue;
    const label = document.createElement('label');
    const input = document.createElement('input');
    input.type = 'checkbox';
    input.onchange = () => controller.change(key, input.checked);
    label.append(input, ' ' + text);
    controls.append(label);
    refresh.push(() => { input.checked = Boolean(material[key]); });
  }
  const actions = document.createElement('div');
  for (const [text, original] of [['恢复原始材质', true], ['应用半哑光', false]]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = text;
    button.onclick = () => {
      controller.preset(original);
      refresh.forEach(update => update(original));
    };
    actions.append(button);
  }
  actions.className = 'material-presets';
  controls.append(actions);
  refresh.forEach(update => update(false));
  document.body.append(panel);
}

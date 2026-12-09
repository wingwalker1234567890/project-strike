/* PROJECT RUSH · aerial perspective (owner 2026-12-09: "赛车加入大气效果").
   Replaces three.js r128's fog chunks for every material that uses fog:
   - distance haze that thickens with distance but never fully hides the far hills (capped);
   - toward the sun the haze turns warm and glows (backlight), away from it it stays cool;
   - the game's own linear far fog is kept on top, so the horizon still blends into the sky.
   Loaded right after three.min.js, before any material is compiled. */
(function () {
  if (!window.THREE || !THREE.ShaderChunk) return;
  var C = THREE.ShaderChunk;
  C.fog_pars_vertex = '#ifdef USE_FOG\n\tvarying float fogDepth;\n\tvarying vec3 vFogDirW;\n#endif';
  C.fog_vertex = '#ifdef USE_FOG\n\tfogDepth = - mvPosition.z;\n\tvFogDirW = ( vec4( mvPosition.xyz, 0.0 ) * viewMatrix ).xyz;\n#endif';
  C.fog_pars_fragment = [
    '#ifdef USE_FOG',
    '\tuniform vec3 fogColor;',
    '\tvarying float fogDepth;',
    '\tvarying vec3 vFogDirW;',
    '\t#ifdef FOG_EXP2',
    '\t\tuniform float fogDensity;',
    '\t#else',
    '\t\tuniform float fogNear;',
    '\t\tuniform float fogFar;',
    '\t#endif',
    '#endif'].join('\n');
  C.fog_fragment = [
    '#ifdef USE_FOG',
    '\tvec3 atmD = normalize( vFogDirW );',
    '\tvec3 atmSun = normalize( vec3( 0.744, 0.292, 0.600 ) );',
    '\tfloat atmMu = max( dot( atmD, atmSun ), 0.0 );',
    '\tfloat atmGlow = pow( atmMu, 6.0 );',
    // haze: starts ~25 m out, 1/e at ~900 m, capped so far hills stay readable
    '\tfloat atmH = ( 1.0 - exp( - max( fogDepth - 25.0, 0.0 ) * 0.0011 ) ) * 0.62;',
    // looking into the sun the air is brighter and fuller (forward scattering)
    '\tatmH = min( 0.8, atmH * ( 1.0 + 0.55 * atmGlow ) );',
    // thin air higher up the view: a little less haze looking up the hills
    '\tatmH *= 1.0 - 0.35 * clamp( atmD.y * 2.5, 0.0, 1.0 );',
    '\tvec3 atmCool = fogColor * vec3( 0.96, 1.0, 1.06 );',
    '\tvec3 atmWarm = vec3( 1.0, 0.86, 0.66 ) * max( max( fogColor.r, fogColor.g ), fogColor.b ) * 1.12;',
    '\tvec3 atmCol = mix( atmCool, atmWarm, atmGlow * 0.85 );',
    '\tgl_FragColor.rgb = mix( gl_FragColor.rgb, atmCol, atmH );',
    '\t#ifdef FOG_EXP2',
    '\t\tfloat fogFactor = 1.0 - exp( - fogDensity * fogDensity * fogDepth * fogDepth );',
    '\t#else',
    '\t\tfloat fogFactor = smoothstep( fogNear, fogFar, fogDepth );',
    '\t#endif',
    '\tgl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );',
    '#endif'].join('\n');
})();

import{M as L,O as ue,B,F as Y,S,U as G,V as g,W as O,H as I,N as pe,C as fe,a as U,b as k,A as W,c as re,R as me,d as de,e as ge,L as ve,f as xe,g as we,h as ne,i as be,j as Me,k as ye,G as D,l as F,m as j,I as J,n as $,o as _e,E as Te,p as Z,T as Ce,q as Se,r as ee,P as Pe,s as ke,t as le,u as he,v as H,w as ce,x as ze,y as C,z as Ae,D as Re,J as te,K as se}from"./three-BATft-9-.js";import{m as Ee,t as Fe,s as q}from"./opening-particles-C0kVGrtw.js";const V={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class E{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const De=new ue(-1,1,1,-1,0,1);class Ue extends B{constructor(){super(),this.setAttribute("position",new Y([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Y([0,2,0,0,2,0],2))}}const Be=new Ue;class K{constructor(e){this._mesh=new L(Be,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,De)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ne extends E{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof S?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=G.clone(e.uniforms),this.material=new S({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new K(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ie extends E{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const a=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,n;this.inverse?(o=0,n=1):(o=1,n=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),s.buffers.stencil.setFunc(a.ALWAYS,o,4294967295),s.buffers.stencil.setClear(n),s.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(a.EQUAL,1,4294967295),s.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),s.buffers.stencil.setLocked(!0)}}class Oe extends E{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class Ie{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new g);this._width=i.width,this._height=i.height,t=new O(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:I}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ne(V),this.copyPass.material.blending=pe,this.clock=new fe}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let a=0,s=this.passes.length;a<s;a++){const o=this.passes[a];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),o.needsSwap){if(i){const n=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(n.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(n.EQUAL,1,4294967295)}this.swapBuffers()}ie!==void 0&&(o instanceof ie?i=!0:o instanceof Oe&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new g);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(i,a),this.renderTarget2.setSize(i,a);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(i,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class Ve extends E{constructor(e,t,i=null,a=null,s=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=a,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new U}render(e,t,i){const a=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=a}}const Le={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new U(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class R extends E{constructor(e,t=1,i,a){super(),this.strength=t,this.radius=i,this.threshold=a,this.resolution=e!==void 0?new g(e.x,e.y):new g(256,256),this.clearColor=new U(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new O(s,o,{type:I}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let f=0;f<this.nMips;f++){const m=new O(s,o,{type:I});m.texture.name="UnrealBloomPass.h"+f,m.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(m);const v=new O(s,o,{type:I});v.texture.name="UnrealBloomPass.v"+f,v.texture.generateMipmaps=!1,this.renderTargetsVertical.push(v),s=Math.round(s/2),o=Math.round(o/2)}const n=Le;this.highPassUniforms=G.clone(n.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new S({uniforms:this.highPassUniforms,vertexShader:n.vertexShader,fragmentShader:n.fragmentShader}),this.separableBlurMaterials=[];const h=[6,10,14,18,22];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let f=0;f<this.nMips;f++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[f])),this.separableBlurMaterials[f].uniforms.invSize.value=new g(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const p=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=p,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=G.clone(V.uniforms),this.blendMaterial=new S({uniforms:this.copyUniforms,vertexShader:V.vertexShader,fragmentShader:V.fragmentShader,blending:W,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new U,this._oldClearAlpha=1,this._basic=new re,this._fsQuad=new K(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(i,a);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(i,a),this.renderTargetsVertical[s].setSize(i,a),this.separableBlurMaterials[s].uniforms.invSize.value=new g(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2)}render(e,t,i,a,s){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let n=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=n.texture,this.separableBlurMaterials[h].uniforms.direction.value=R.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=R.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),n=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=o}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);return new S({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new g(.5,.5)},direction:{value:new g(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * w;
					}
					gl_FragColor = vec4( diffuseSum, 1.0 );
				}`})}_getCompositeMaterial(e){return new S({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}R.BlurDirectionX=new g(1,0);R.BlurDirectionY=new g(0,1);const N={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class Ge extends E{constructor(){super(),this.uniforms=G.clone(N.uniforms),this.material=new me({name:N.name,uniforms:this.uniforms,vertexShader:N.vertexShader,fragmentShader:N.fragmentShader}),this._fsQuad=new K(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},de.getTransfer(this._outputColorSpace)===ge&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===ve?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===xe?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===we?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===ne?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===be?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Me?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===ye&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}const Qe=`
attribute vec3 goal;
attribute float seed;
uniform float clock, blend, size, density, shape, alpha, impulse;
uniform vec3 touch;
varying vec3 tint;
varying float intensity;
float hash(vec3 p){p=fract(p*.3183+vec3(.13,.27,.41));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
float noise(vec3 p){
  vec3 a=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(mix(hash(a),hash(a+vec3(1,0,0)),f.x),mix(hash(a+vec3(0,1,0)),hash(a+vec3(1,1,0)),f.x),f.y),
             mix(mix(hash(a+vec3(0,0,1)),hash(a+vec3(1,0,1)),f.x),mix(hash(a+vec3(0,1,1)),hash(a+vec3(1,1,1)),f.x),f.y),f.z);
}
void main(){
  float t=smoothstep(0.,1.,clamp(blend*1.18-seed*.18,0.,1.));
  vec3 p=mix(position,goal,t);
  float arc=sin(t*3.14159265);
  vec3 field=vec3(noise(p*.57+clock*.10),noise(p.yzx*.54+seed*2.+clock*.10),noise(p.zxy*.56-clock*.11))-.5;
  p+=field*(.048+arc*2.45);
  p.xy+=vec2(cos(seed*63.+t*4.),sin(seed*63.+t*4.))*arc*.29;
  if(shape==2.){p.z+=abs(p.x)*(.13+.14*sin(clock*2.1));p.x*=.95+.05*cos(clock*2.1);}
  vec3 q=p-touch;float influence=impulse*exp(-dot(q.xy,q.xy)*1.45);
  p.xy+=normalize(q.xy+vec2(.001))*.47*influence;p.z+=influence*.23;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(size*(.58+seed*1.24)*density*14./max(2.,-mv.z),1.,9.);
  tint=mix(vec3(.64,.42,1.),vec3(1.65,.97,.43),smoothstep(.18,.91,seed));
  if(shape==3.||shape==5.)tint=mix(vec3(.64,.39,.98),vec3(1.52,.87,.51),smoothstep(-1.7,2.,p.y+.7*seed));
  if(shape==4.)tint=mix(vec3(.75,.44,.87),vec3(1.72,.77,.53),smoothstep(.3,2.6,length(p.xy)+seed*.3));
  if(shape==1.||shape==6.||shape==7.)tint=mix(vec3(.90,.58,.53),vec3(1.8,1.34,.77),seed);
  intensity=alpha*(.44+.56*seed)*(.93+.07*sin(seed*538.+clock*.8))*(1.+influence);
}`,je=`
varying vec3 tint; varying float intensity;
void main(){vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);if(r>1.)discard;float f=exp(-r*4.);gl_FragColor=vec4(tint,intensity*f);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`,He=`
attribute float seed;uniform float clock,travel,density,impulse;uniform vec2 cursor;uniform vec2 aspect;varying vec3 tint;varying float intensity;
void main(){vec3 p=position;p.z=mod(position.z+travel,45.)-31.;p.x+=.09*sin(clock*.085+seed*8.);
vec4 mv=modelViewMatrix*vec4(p,1.);vec4 clip=projectionMatrix*mv;vec2 d=(clip.xy/clip.w-cursor)*aspect;float touch=exp(-dot(d,d)*26.)*impulse;clip.xy+=normalize(d+vec2(.001))*.048*clip.w*touch;gl_Position=clip;
gl_PointSize=clamp((.48+pow(seed,4.)*2.6+touch)*density*15./max(1.,-mv.z),1.,6.5*density);
tint=mix(vec3(.61,.60,.97),vec3(1.55,1.13,.75),seed);intensity=(.28+.60*seed)*(.9+.10*sin(clock*.5+seed*200.))*(1.+touch);}`,We=`
attribute vec3 origin;attribute vec3 velocity;attribute float offset,tail,kind,seed;uniform float clock,density,alpha;varying vec3 tint;varying float intensity;
void main(){
float elapsed=mod(clock+offset,5.6)-tail*.42;float age=clamp(elapsed,0.,3.9);
vec3 p=origin+1.30*velocity*(1.-exp(-age*1.65))-.5*vec3(0.,.28,0.)*age*age;
float fade=smoothstep(.0,.3,elapsed)*(1.-smoothstep(1.45,3.35,elapsed));
if(kind>1.5){float u=mod(clock*.17+offset,1.);p=origin+vec3(5.,-3.,0.)*(u-tail*.023);fade=smoothstep(.0,.15,u)*(1.-smoothstep(.73,1.,u));}
else if(kind>.5){float u=mod(clock*.19+offset,1.);float a=seed*6.28318;float r=.2+u*5.8;p=vec3(cos(a)*r,-1.35+.24*sin(a*3.+u*7.)+.11*u,sin(a)*r*.68);fade=sin(3.14159*u)*.55;}
vec4 mv=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*mv;gl_PointSize=clamp((1.85+seed*2.25)*(1.-tail*.35)*density*14./max(3.,-mv.z),1.,8.);
tint=mix(vec3(1.46,.82,2.6),vec3(2.9,1.78,.72),smoothstep(.14,.62,fract(offset*.61+seed*.16)));intensity=fade*alpha*(1.-tail*.70);}`;function qe(){const l=new D,e=new D,t=new F({color:16769735,roughness:.58}),i=new F({color:16314086,roughness:.34}),a=new F({color:12756937,roughness:.48}),s=new F({color:15776882,metalness:.57,roughness:.29}),o=new F({color:5128287,metalness:.5,roughness:.34}),n=(r,u,c,d,x,y=l)=>{const w=new L(r,u);return w.position.set(c,d,x),y.add(w),w};function h(r,u,c,d){const y=[[0,0],[r-.065,0],[r-.018,.015],[r,.065],[r,c-.065],[r-.018,c-.018],[r-.065,c],[0,c]];n(new ee(y.map(([w,_])=>new g(w,_)),72),d,0,u,0)}function p(r,u,c,d){const x=n(new ke(r,c,8,80),d,0,u,0);x.rotation.x=Math.PI/2}function f(r,u,c,d,x,y=0){const w=new j(1,8,6),_=new J(w,x,c),b=new $;for(let T=0;T<c;T++){const P=T/c*Math.PI*2;b.position.set(r*Math.sin(P),u-y*Math.abs(Math.sin(P*5)),r*Math.cos(P)),b.scale.setScalar(d*(.8+.2*Math.cos(P*10))),b.updateMatrix(),_.setMatrixAt(T,b.matrix)}l.add(_)}h(2.14,-1.48,.16,o),p(2.11,-1.38,.027,s),h(1.87,-1.32,.9,a),h(1.88,-.52,.14,t),p(1.86,-1.22,.025,s),p(1.86,-1.14,.012,s),f(1.872,-.54,220,.04,i,.23),f(1.877,-.61,220,.018,s,.23),h(1.4,-.39,.8,t),h(1.41,.325,.1,i),p(1.4,-.32,.024,s),f(1.395,.28,170,.034,i,.17),h(.92,.425,.61,a),h(.935,.965,.115,i),p(.92,.48,.02,s),f(.925,.92,120,.029,i,.1);for(const[r,u,c,d]of[[1.62,-.34,21,.1],[1.2,.45,16,.085],[.76,1.1,12,.07]]){const x=new j(1,10,8),y=new J(x,i,c*5),w=new $;for(let _=0;_<c;_++)for(let b=0;b<5;b++){const T=_/c*Math.PI*2,P=b*Math.PI*.4;w.position.set(r*Math.cos(T)+d*.48*Math.cos(P),u+.045,r*Math.sin(T)+d*.48*Math.sin(P)),w.scale.set(d*.72,d*.81,d*.63),w.updateMatrix(),y.setMatrixAt(_*5+b,w.matrix)}l.add(y)}const m=new _e;for(let r=0;r<10;r++){const u=Math.PI/2+r*Math.PI/5,c=r%2?.065:.145;m[r?"lineTo":"moveTo"](Math.cos(u)*c,Math.sin(u)*c)}m.closePath();const v=new Te(m,{depth:.023,bevelEnabled:!1});for(let r=0;r<11;r++){const u=r/11*Math.PI*2,c=n(v,s,1.878*Math.sin(u),-.91,1.878*Math.cos(u));c.rotation.y=u,c.rotation.z=Math.sin(r)*.25}for(let r=0;r<5;r++){const u=r/5*Math.PI*2+.3,c=Math.sin(u)*.47,d=Math.cos(u)*.47,x=.56+r%3*.12;n(new Z(.06,.06,x,14),r%2?a:t,c,1.07+x/2,d);const y=[];for(let b=0;b<=40;b++){const T=b/40;y.push(new k(c+.061*Math.cos(T*16),1.07+T*x,d+.061*Math.sin(T*16)))}n(new Ce(new Se(y),40,.008,4,!1),s,0,0,0),n(new Z(.012,.012,.075,6),o,c,1.09+x,d);const w=new D;w.position.set(c,1.125+x,d),e.add(w);const _=new ee([[0,0],[.048,.04],[.055,.09],[.04,.15],[.016,.21],[0,.25]].map(b=>new g(...b)),14);n(_,new re({color:new U(3,1.27,.35)}),0,0,0,w)}l.add(e);const M=new Pe(16762512,4,7);return M.position.set(0,2.2,1),l.add(M),l.rotation.x=.14,{group:l,update(r,u){const c=Math.max(0,1-u);e.visible=c>.005,e.children.forEach((d,x)=>{d.scale.set(c,c*(.98+.055*Math.sin(r*3+x)),c),d.rotation.z=.075*Math.sin(r*2.2+x)}),M.intensity=4*c,l.rotation.y=Math.sin(r*.14)*.1,l.position.y=.1*Math.sin(r*.62)}}}const Ke=`
attribute vec4 detail;
uniform float clock, phase, kind, density, motion;
uniform vec2 cursor;
varying vec3 ink;
varying float opacity, ray, rotation;
const float PI = 3.14159265;
void main() {
  float seed=detail.x, tw=detail.y;
  vec3 p=position;
  float spark=smoothstep(.12,1.65,phase);
  float orbit=smoothstep(2.2,4.5,phase);
  float grow=smoothstep(5.7,10.3,phase);
  float crown=smoothstep(10.15,12.65,phase);
  float height=(p.y+2.38)/4.8;
  float pulse=.87+.13*sin(clock*1.6+tw*91.);
  vec3 ice=vec3(.42,.54,1.32);
  vec3 lilac=vec3(.78,.55,1.27);
  vec3 gold=vec3(2.0,1.27,.62);
  ink=mix(ice,lilac,tw);
  float size=1.;
  if(kind<.5){
    p.x+=motion*.10*sin(clock*.15+seed*6.);
    size=.68+pow(tw,9.)*4.6;
    opacity=(.17+.63*seed)*smoothstep(2.45,5.0,phase);
    ink=mix(ink,gold,pow(tw,7.));ray=step(.988,tw)*.68;
  }else if(kind<1.5){
    float angle=detail.w+clock*.22*motion;
    float r=length(p.xz);
    p.xz=vec2(cos(angle),sin(angle))*r;
    float spread=smoothstep(2.25+seed*.34,4.5+seed*.23,phase);
    p.xz*=.05+.95*spread;
    float tilt=.08+.42*smoothstep(3.90,5.8,phase)-.10*grow;
    float bank=.38*smoothstep(3.7,5.4,phase)-.33*grow;
    p.yz=mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt))*p.yz;
    p.xy=mat2(cos(bank),sin(bank),-sin(bank),cos(bank))*p.xy;
    p.y-=2.40*grow;
    float wave=.37+.63*pow(.5+.5*cos(angle*3.+r*2.3-phase*1.8),2.);
    opacity=spread*(.20+.59*wave)*mix(1.,.49,grow);
    size=.65+tw*1.1+pow(tw,11.)*3.6;
    ink=mix(ink,gold,smoothstep(.86,1.,seed));
    ray=step(.966,tw)*.94;
  }else if(kind<2.5){
    float rise=smoothstep(height*.76-.12,height*.76+.28,grow);
    float angle=atan(p.z,p.x)+clock*.20*motion;
    float radius=length(p.xz);
    p.xz=vec2(cos(angle),sin(angle))*radius;
    p.y=mix(-2.38,p.y,rise);
    p.xz*=1.0+(.5+.45*tw)*(1.-rise);
    p+=.025*sin(p.yzx*5.+clock*1.28+seed*25.)*motion;
    float ribbons=smoothstep(.72,.80,seed);
    float front=smoothstep(-1.8,1.9,p.z);
    size=.64+.86*tw+ribbons*.43+pow(tw,13.)*5.6;
    opacity=rise*(.26+.43*front+ribbons*.13);
    ink=mix(ink,gold,smoothstep(.75,.98,detail.z));
    ray=step(.948,tw)*mix(.65,.95,ribbons);
  }else if(kind<3.5){
    p.y+=2.94;
    ink=mix(vec3(.49,.71,1.85),vec3(1.55,.83,1.68),tw);
    size=.85+pow(tw,6.)*3.4;
    opacity=crown*(1.0-.55*seed);
    ray=step(.945,tw)*.72;
  }else if(kind<4.5){
    float rise=smoothstep(height*.76-.10,height*.76+.32,grow);
    float a=atan(p.z,p.x)+clock*.20*motion;
    float r=length(p.xz);
    p.xz=vec2(cos(a),sin(a))*r;
    p.y=mix(-2.38,p.y,rise);
    float glints=.40+.60*pow(.5+.5*sin(3.2*a+8.*height-clock*.8),5.);
    ink=mix(vec3(.84,1.05,2.),vec3(2.25,1.46,.71),smoothstep(.75,.98,seed));
    size=.95+tw*1.35+pow(tw,15.)*5.;
    opacity=rise*glints*mix(.43,.95,smoothstep(-1.6,1.9,p.z));
    ray=step(.964,tw)*.96;
  }else{
    float r=length(p.xy);
    p.xy*=.45+.85*smoothstep(1.25,2.4,phase);
    float corona=smoothstep(1.25+r*.43,2.20+r*.45,phase)*(1.-smoothstep(2.4,3.58,phase));
    ink=mix(vec3(.78,.67,1.95),vec3(1.75,1.34,1.0),tw);
    size=.85+tw*.78;
    opacity=corona*(1.-r*.85)*(.46+.49*seed);
    ray=0.;
  }
  float finish=smoothstep(12.20,13.7,phase);
  p.x+=clamp(cursor.x,-1.,1.)*p.z*.027*motion*orbit;
  p.y+=clamp(cursor.y,-1.,1.)*p.z*.023*motion*orbit;
  vec4 mv=modelViewMatrix*vec4(p,1.);
  gl_Position=projectionMatrix*mv;
  gl_PointSize=clamp(size*density*11.8/max(4.,-mv.z)*(1.+finish*.10),1.,16.);
  opacity*=pulse;
  rotation=(detail.w-.5)*.35;
}`,Xe=`
varying vec3 ink;
varying float opacity, ray, rotation;
void main() {
  vec2 p=gl_PointCoord*2.-1.;
  float d=dot(p,p);
  if(d>1.||opacity<.008)discard;
  vec2 q=abs(mat2(cos(rotation),sin(rotation),-sin(rotation),cos(rotation))*p);
  float flare=(exp(-q.x*35.-q.y*3.9)+exp(-q.y*35.-q.x*3.9))*ray;
  float shape=exp(-d*8.)*.68+exp(-d*2.9)*.15+flare*.50;
  gl_FragColor=vec4(ink,opacity*shape);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Ye=`
uniform float scale; uniform vec2 sizes;
varying vec2 uvPoint;
void main(){uvPoint=uv*2.-1.;vec4 mv=modelViewMatrix*vec4(0.,0.,0.,1.);mv.xy+=position.xy*scale*sizes;gl_Position=projectionMatrix*mv;}`,Je=`
uniform float strength, hue, power;
varying vec2 uvPoint;
void main(){
  vec2 p=uvPoint;float r=length(p);
  if(r>1.||strength<.003)discard;
  float a=atan(p.y,p.x);
  float spikes=pow(abs(cos(a*3.+.18)),47.)*.55+pow(abs(cos(a*4.-.19)),58.)*.20;
  float rays=spikes*exp(-r*3.45)*(1.-smoothstep(.06,1.,r));
  float bars=exp(-abs(p.y)*59.-abs(p.x)*4.1)*.22;
  float core=exp(-r*r*255.)+exp(-r*16.)*.58+exp(-r*4.9)*.13;
  float ring=exp(-pow((r-.37)*14.,2.))*.14*power;
  vec3 color=mix(vec3(.74,.66,1.3),vec3(1.65,1.2,.71),hue);
  gl_FragColor=vec4(color,(rays+bars+core+ring)*strength);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,$e=`
varying vec3 normalView, point;
void main(){point=position;normalView=normalize(normalMatrix*normal);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,Ze=`
varying vec3 normalView, point;
uniform float amount, clock;
void main(){
  if(amount<.005)discard;
  vec3 n=normalize(normalView);
  float rim=pow(1.-max(0.,n.z),2.25);
  float light=.5+.5*sin(13.*point.y+7.*point.x+2.*sin(point.z*14.-clock*.15));
  float dust=pow(.5+.5*sin(45.*point.x+17.*point.y)*sin(41.*point.z+7.*point.x),15.);
  float streak=pow(light,4.)*(.29+.17*sin(19.*point.z));
  vec3 color=mix(vec3(.36,.68,1.62),vec3(1.21,.70,1.47),light);
  gl_FragColor=vec4(color,amount*(rim*.83+streak*.28+dust*.28+.035));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Q=(l,e,t)=>new S({vertexShader:l,fragmentShader:e,uniforms:Object.fromEntries(Object.entries(t).map(([i,a])=>[i,{value:a}])),transparent:!0,depthWrite:!1,blending:W}),A=(l,e,t)=>C.smoothstep(l,e,t),ae=[[1600,3900,6700],[5500,11300,22e3],[8100,17400,34600],[420,720,1400],[3500,8800,14700],[350,600,900]];class et{constructor(){this.scene=new le,this.camera=new he(39,1,.1,62),this.root=new D,this.scene.add(this.root),this.layers=ae.map((e,t)=>{const{positions:i,details:a}=Ee(t,e[2]),s=new B;s.setAttribute("position",new H(i,3)),s.setAttribute("detail",new H(a,4));const o=new ce(s,Q(Ke,Xe,{clock:0,phase:0,kind:t,density:1,motion:1,cursor:new g}));return o.frustumCulled=!1,this.root.add(o),o}),this.flare=new L(new ze(2,2),Q(Ye,Je,{strength:0,hue:0,scale:1,sizes:new g(1,1),power:0})),this.flare.frustumCulled=!1,this.flare.renderOrder=2,this.root.add(this.flare),this.orb=new L(new j(.47,36,24),Q($e,Ze,{amount:0,clock:0})),this.orb.position.y=2.94,this.root.add(this.orb)}resize(e,t,i,a){this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.distance=Math.max(this.camera.aspect<.85?13.25:12.75,7/this.camera.aspect),this.layers.forEach((s,o)=>{s.geometry.setDrawRange(0,ae[o][a]),s.material.uniforms.density.value=i*Math.max(.83,Math.min(1.47,t/680))})}update(e,t,i){const a=t?0:1,s=t?14:Math.min(e,14),o=t?12:e,n=A(s,5.7,11.8),h=A(s,10.15,12.65),p=A(s,2.25,5.7),f=a*(.4*p+.18*n);this.camera.position.set(f,this.camera.aspect<.85?.02:.1,this.distance),this.camera.lookAt(0,0,0),this.root.position.y=this.camera.aspect<.85?.43:.52;for(const r of this.layers){const u=r.material.uniforms;u.clock.value=o,u.phase.value=s,u.motion.value=a,u.cursor.value.copy(i)}this.layers[0].visible=s>2.45,this.layers[1].visible=s>2.18,this.layers[2].visible=s>5.65,this.layers[3].visible=s>10.15,this.layers[4].visible=s>5.65,this.layers[5].visible=s>1.2&&s<3.59,this.orb.material.uniforms.amount.value=h,this.orb.material.uniforms.clock.value=o*.8,this.orb.visible=h>.002;const m=this.flare.material.uniforms;this.flare.position.set(0,-2.38*n+5.27*h,.68);const v=A(s,.09,2.35),M=A(s,1.5,2.45)*(1-A(s,2.65,4));m.scale.value=.25+1.95*v+.3*p-.79*n+.5*h,m.sizes.value.set(1.33,1),m.strength.value=(v*(.41-.26*n)+h*.39)*(t?.73:1),m.hue.value=.34+.54*h,m.power.value=M}}const oe=["galaxy","name","butterfly","planet","flower","ring","anthem","letter"],z=(l,e)=>new H(l,e),tt=l=>Object.fromEntries(Object.entries(l).map(([e,t])=>[e,{value:t}]));function X(l,e,t){const i=new S({vertexShader:e,fragmentShader:je,uniforms:tt(t),transparent:!0,depthWrite:!1,blending:W}),a=new ce(l,i);return a.frustumCulled=!1,a}function st(){const e=q(345),t=new Float32Array(1900*3),i=new Float32Array(1900);for(let s=0;s<1900;s++)t.set([(e()-.5)*63,(e()-.5)*37,e()*45],s*3),i[s]=e();const a=new B;return a.setAttribute("position",z(t,3)),a.setAttribute("seed",z(i,1)),X(a,He,{clock:0,travel:0,density:1,impulse:0,cursor:new g(9,9),aspect:new g(1,1)})}function it(){const l=q(8712),e=[],t=[],i=[],a=[],s=[],o=[];function n(p,f,m,v,M,r){for(let u=0;u<v;u++)e.push(...p),t.push(...f),i.push(m),a.push(u/Math.max(1,v-1)),s.push(M),o.push(r)}for(let p=0;p<8;p++){const f=[(p%3-1)*1.84+(l()-.5)*.84,(l()-.24)*2.35,(l()-.5)*2],m=p*.72+.55;for(let v=0;v<200;v++){const M=l()*Math.PI*2,r=l()*2-1,u=Math.sqrt(1-r*r),c=.95+l()*.92;n(f,[u*Math.cos(M)*c,r*c,u*Math.sin(M)*c],m,11,l(),0)}}for(let p=0;p<1400;p++)n([0,0,0],[0,0,0],l()*.07,1,l(),1);for(let p=0;p<12;p++)n([(l()-.8)*9,1.8+l()*3,-2-l()*4],[0,0,0],l(),32,l(),2);const h=new B;h.setAttribute("position",z(new Float32Array(e.length),3));for(const[p,f,m]of[["origin",e,3],["velocity",t,3],["offset",i,1],["tail",a,1],["seed",s,1],["kind",o,1]])h.setAttribute(p,z(new Float32Array(f),m));return X(h,We,{clock:0,density:1,alpha:0})}class rt{constructor(e,t,i){this.canvas=e,this.name=t.name,this.onQuality=i,this.renderer=new Ae({canvas:e,antialias:!1,alpha:!0,powerPreference:"high-performance"}),this.renderer.setClearColor(0,1),this.renderer.toneMapping=ne,this.renderer.toneMappingExposure=1.04,this.scene=new le,this.camera=new he(40,1,.1,95),this.camera.position.z=14,this.scene.add(new Re(16770266,7890326,2.1));const a=new te(16770761,3.1);a.position.set(-4,7,5),this.scene.add(a);const s=new te(12758015,2.8);s.position.set(4,3,-3),this.scene.add(s),this.anchor=new D,this.scene.add(this.anchor),this.baseTier=matchMedia("(pointer:coarse)").matches||innerWidth<760||navigator.hardwareConcurrency<=4?1:2,this.count=[8192,24576,49152][this.baseTier],this.cache=new Map,this.current="scatter",this.morph=1;const o=this.get("scatter"),n=q(),h=new B;h.setAttribute("position",z(o.slice(),3).setUsage(se)),h.setAttribute("goal",z(o.slice(),3).setUsage(se)),h.setAttribute("seed",z(Float32Array.from({length:this.count},n),1)),this.dust=X(h,Qe,{clock:0,blend:0,size:1.47,density:1,shape:0,alpha:0,impulse:0,touch:new k(99,99,0)}),this.anchor.add(this.dust),this.stars=st(),this.scene.add(this.stars),this.opening=new et,this.openingCursor=new g,this.clock=0,this.travel=0,this.dustAlpha=0,this.cakeAlpha=0,this.fireAlpha=0,this.impulse=0,this.cursor=new g(9,9),this.frameSamples=[],this.autoTier=this.baseTier,this.mode="auto",this.setQuality("auto"),this.observer=new ResizeObserver(()=>this.resize()),this.observer.observe(e)}get(e){return this.cache.has(e)||this.cache.set(e,Fe(e,this.count,this.name)),this.cache.get(e)}setQuality(e,t=this.autoTier){this.mode=e,this.autoTier=t,this.tier=e==="low"?0:t,this.drawCount=Math.min(this.count,[8192,24576,49152][this.tier]),this.dust.geometry.setDrawRange(0,this.drawCount),this.stars.geometry.setDrawRange(0,[650,1100,1900][this.tier]),this.dpr=Math.min(devicePixelRatio||1,[.9,1.18,1.55][this.tier]),this.renderer.setPixelRatio(this.dpr),this.composer?.setPixelRatio(this.dpr),this.composer&&this.tier===0&&(this.composer.dispose(),this.bloom.dispose(),this.output.dispose(),this.composer=null),this.canvas.dataset.tier=String(this.tier),this.canvas.dataset.particles=String(this.drawCount),this.resize(),this.onQuality?.(this.tier,this.drawCount)}resize(){const e=this.canvas.clientWidth,t=this.canvas.clientHeight;if(!e||!t)return;this.dirty=!0,this.renderer.setSize(e,t,!1),this.composer?.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix();const i=14*Math.tan(C.degToRad(20)),a=i*e/t,s=innerWidth<=760&&e/t<1.25;this.anchor.position.set(s?0:a*.438,s?i*.38:-i*.035,0),this.worldScale=s?Math.min(a*.3,.86):Math.min(a*.132,1.18),this.anchor.scale.setScalar(this.worldScale);const o=this.dpr*Math.max(.76,Math.min(1.7,t/730));this.opening.resize(e,t,this.dpr,this.tier),this.density=o;for(const n of[this.dust,this.stars])n.material.uniforms.density.value=o;this.fire&&(this.fire.material.uniforms.density.value=o),this.stars.material.uniforms.aspect.value.set(e/t,1)}aim(e,t,i=1){this.cursor.set(e,t),this.openingCursor.set(e,t),this.impulse=i}morphTo(e){if(e===this.current)return;const t=this.dust.geometry,i=t.attributes.position,a=t.attributes.goal;if(this.morph>=1)i.array.set(a.array);else for(let s=0;s<this.count;s++){let o=C.clamp(this.morph*1.18-t.attributes.seed.array[s]*.18,0,1);o=o*o*(3-2*o);for(let n=3*s;n<s*3+3;n++)i.array[n]=C.lerp(i.array[n],a.array[n],o)}i.needsUpdate=!0,a.array.set(this.get(e)),a.needsUpdate=!0,this.morph=0,this.current=e}measure(e){if(!(this.mode!=="auto"||!this.autoTier||e<=0)&&(this.frameSamples.push(Math.min(e,.3)),this.frameSamples.length>=70)){const t=this.frameSamples.reduce((i,a)=>i+a,0)/this.frameSamples.length;this.frameSamples=[],t>.043&&this.setQuality("auto",this.autoTier-1)}}render(e,t){if(this.dirty=!1,!e.started){this.opening.update(e.openingElapsed,e.reduced,this.openingCursor),this.draw(this.opening.scene,this.opening.camera,!0);return}const i=e.reduced?.36:1;this.clock+=t*i,this.impulse=Math.max(0,this.impulse-t*1.16);const a=e.started&&e.index!==3&&e.index!==4,s=e.index===0?"galaxy":e.index===1?"name":e.index===2?oe[2+e.form]:e.index===5?"anthem":"letter";a&&this.morphTo(s);const o=1-Math.exp(-t*4.1);this.morph=Math.min(1,this.morph+t/(e.reduced?.72:1.72)),this.dustAlpha=C.lerp(this.dustAlpha,a?1:0,o),this.cakeAlpha=C.lerp(this.cakeAlpha,e.index===3?1:0,o),this.fireAlpha=C.lerp(this.fireAlpha,e.index===4?1:0,o);const n=this.dust.material.uniforms,h=this.stars.material.uniforms;n.clock.value=this.clock,n.blend.value=this.morph,n.shape.value=oe.indexOf(this.current);const p=this.current==="galaxy",f=["anthem","name","letter"].includes(this.current),m=this.tier===0?1.35:this.tier===1?1.08:.88;n.size.value=m*(p?1.43:f?1.17:1.48),n.alpha.value=this.dustAlpha*m*(p?.59:f?.55:.72),this.dust.visible=this.dustAlpha>.012;const v=this.camera.position.z*Math.tan(C.degToRad(20)),M=v*this.camera.aspect;n.touch.value.set((this.cursor.x*M-this.anchor.position.x)/this.worldScale,(this.cursor.y*v-this.anchor.position.y)/this.worldScale,0),n.impulse.value=this.impulse,this.dust.rotation.y=p?Math.sin(this.clock*.12)*.22:f?0:Math.sin(this.clock*.22)*.17,this.dust.rotation.z=p?.075*Math.sin(this.clock*.13):0;const r=e.started&&e.index===0;this.camera.position.z=C.lerp(this.camera.position.z,r?14-1.6*Math.min(e.elapsed/10,1):14,o*.43),this.camera.position.x=C.lerp(this.camera.position.x,e.reduced?0:.1*Math.sin(this.clock*.13),o*.32),this.travel+=t*(r?3.4:.18)*i,h.clock.value=this.clock,h.travel.value=this.travel,h.cursor.value.copy(this.cursor),h.impulse.value=this.impulse,e.index===3&&!this.cake&&(this.cake=qe(),this.anchor.add(this.cake.group)),this.cake&&(this.cake.group.visible=this.cakeAlpha>.018,this.cake.group.visible&&(this.cake.group.scale.setScalar(this.cakeAlpha*1.18),this.cake.update(this.clock,e.wishTime===null?0:Math.min(e.wishTime/.9,1)))),e.index===4&&!this.fire&&(this.fire=it(),this.fire.material.uniforms.density.value=this.density,this.anchor.add(this.fire)),this.fire&&(this.fire.visible=this.fireAlpha>.012,this.fire.visible&&(this.fire.material.uniforms.clock.value=e.index===4?e.elapsed+.65:this.fire.material.uniforms.clock.value,this.fire.material.uniforms.alpha.value=this.fireAlpha)),this.draw(this.scene,this.camera,!1),this.canvas.dataset.shape=this.current}draw(e,t,i){this.tier>0?(this.composer||(this.composer=new Ie(this.renderer),this.renderPass=new Ve(e,t),this.composer.addPass(this.renderPass),this.bloom=new R(new g(1,1),.3,.5,.94),this.output=new Ge,this.composer.addPass(this.bloom),this.composer.addPass(this.output)),this.renderPass.scene=e,this.renderPass.camera=t,this.bloom.strength=i?.53:.3,this.bloom.threshold=i?.63:.94,this.composer.render()):this.renderer.render(e,t)}}export{rt as Space};

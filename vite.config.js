import{defineConfig}from'vite';

// Vite drops blocking="render" from the built script tag. Page transitions need
// it: the browser must wait for the new page to render before fading to it.
export default defineConfig({
 plugins:[{name:'blocking-script',enforce:'post',transformIndexHtml:{order:'post',handler:html=>html.replace(/<script type="module" crossorigin/,'<script type="module" blocking="render" crossorigin')}}]
});

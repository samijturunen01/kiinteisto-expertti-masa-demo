/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * The company has no photographs online (no website, no social media, no photos on its Google
 * listing). Every photo below is licensed Unsplash stock used as an ILLUSTRATION only and is
 * labelled "Kuvituskuva" on the site (docs/ASSET_PROVENANCE.md, docs/IMAGE_REPLACEMENT_LIST.md).
 */
export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  quality: 80,
  images: {
    'kerrostalo-talvi': { file: 'source-assets/stock/kerrostalo-talvi-jarvi.jpg', widths: [480, 720, 960, 1280, 1600] },
    'sisapiha-talvi': { file: 'source-assets/stock/sisapiha-talvi.jpg', widths: [480, 720, 960, 1280], crop: [0, 700, 2400, 2400] },
    lumilapiot: { file: 'source-assets/stock/lumilapiot.jpg', widths: [480, 720, 960, 1280] },
    'harava-lehdet': { file: 'source-assets/stock/harava-lehdet.jpg', widths: [480, 720, 960, 1280] },
    ruohonleikkuri: { file: 'source-assets/stock/ruohonleikkuri.jpg', widths: [480, 720, 960, 1280] },
    lammonjakohuone: { file: 'source-assets/stock/lammonjakohuone.jpg', widths: [480, 720, 960, 1280], crop: [0, 600, 2400, 1800] },
    ilmanvaihto: { file: 'source-assets/stock/ilmanvaihto.jpg', widths: [480, 720, 960, 1280] },
    tyokalut: { file: 'source-assets/stock/tyokalut.jpg', widths: [480, 720, 960, 1280] },
  },
}

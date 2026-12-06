export default { output: "export", trailingSlash: true, images: { unoptimized: true }, env: { NEXT_PUBLIC_BUILD_DATE: new Date().toISOString().slice(0, 10) } };

import { saveAs } from "file-saver";

export const downloadSvgFile = (
  svgElement: SVGSVGElement,
  fileName: string
) => {
  const serializer = new XMLSerializer();
  let svgString = serializer.serializeToString(svgElement);

  if (!svgString.includes('xmlns="http://www.w3.org/2000/svg"')) {
    svgString = svgString.replace(
      "<svg",
      '<svg xmlns="http://www.w3.org/2000/svg"'
    );
  }

  const blob = new Blob([svgString], {
    type: "image/svg+xml;charset=utf-8",
  });

  saveAs(blob, fileName);
};

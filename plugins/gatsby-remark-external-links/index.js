const visit = require("unist-util-visit");

module.exports = ({ markdownAST }, { siteUrl }) => {
  const site = new URL(siteUrl);
  const definitions = new Map();
  visit(markdownAST, "definition", (node) => {
    definitions.set(node.identifier, node.url);
  });

  visit(markdownAST, ["link", "linkReference"], (node) => {
    const href = node.url ?? definitions.get(node.identifier);
    if (!href || !URL.canParse(href, site)) return;
    const url = new URL(href, site);
    if (!/^https?:$/.test(url.protocol) || url.origin === site.origin) return;

    node.data ??= {};
    node.data.hProperties = {
      ...node.data.hProperties,
      target: "_blank",
      rel: "noopener noreferrer",
    };
  });
};

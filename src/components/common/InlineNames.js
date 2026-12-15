import React from "react";
import styled from "styled-components";
import { useTranslation } from "gatsby-plugin-react-i18next";
import RegionFlag from "./RegionFlag";
import baidu from "@src/static/institutions/baidu.png";
import cuhk from "@src/static/institutions/cuhk.png";
import hust from "@src/static/institutions/hust.png";
import imperial from "@src/static/institutions/imperial.png";

// Icons from www.cuhk.edu.hk/english/images/fav-icons/favicon-96x96.png,
// gs.hust.edu.cn/img/logo.png, profiles.imperial.ac.uk/favicon.ico and www.baidu.com/favicon.ico.
const institutions = [
  {
    names: ["The Chinese University of Hong Kong", "CUHK", "香港中文大学"],
    href: "https://www.cuhk.edu.hk/",
    icon: cuhk,
  },
  {
    names: [
      "Huazhong University of Science and Technology",
      "HUST",
      "华中科技大学",
    ],
    href: "https://www.hust.edu.cn/",
    icon: hust,
    style: "seal",
  },
  {
    names: ["Imperial College London", "帝国理工学院"],
    href: "https://www.imperial.ac.uk/",
    icon: imperial,
    style: "monogram",
  },
  {
    names: ["Baidu Research", "百度研究院"],
    href: "https://research.baidu.com/",
    icon: baidu,
    region: "cn",
    style: "baidu",
  },
];

const byName = new Map(
  institutions.flatMap((item) => item.names.map((name) => [name, item])),
);
// Match the full university name before its location in both languages.
const locations = new Map([
  ["Hong Kong", "hk"],
  ["香港", "hk"],
]);
const names = new RegExp(
  `(${[...byName.keys(), ...locations.keys()].join("|")})`,
);

const Institution = styled.a`
  &:lang(zh) {
    margin-inline-start: 0.15em;
  }
  span {
    white-space: nowrap;
  }
  img.logo {
    width: 1.05em;
    height: 1.05em;
    margin-inline-end: 0.24em;
    vertical-align: -0.16em;
    object-fit: contain;
  }
  span > img:not(.logo) {
    margin-inline-start: 0.28em;
    font-size: 0.9em;
  }
  /* The HUST seal occupies the left end of the university wordmark. */
  img.seal {
    width: 1.38em;
    object-fit: cover;
    object-position: left;
  }
  img.baidu {
    border-radius: 0.24em;
  }
  img.monogram {
    width: 0.95em;
    height: 0.95em;
    border-radius: 0.14em;
    vertical-align: -0.1em;
  }
`;

const Location = styled.span`
  white-space: nowrap;
  img {
    margin-inline-end: 0.25em;
  }
`;

const InlineNames = ({ children }) => {
  const { t } = useTranslation();
  return children.split(names).map((text, i) => {
    const region = locations.get(text);
    if (region) {
      return (
        <Location key={i}>
          <RegionFlag code={region} />
          {text}
        </Location>
      );
    }
    const item = byName.get(text);
    if (!item) return text;
    const words = text.split(" ");
    return (
      <Institution key={i} href={item.href}>
        {words.map((word, index) => (
          <React.Fragment key={index}>
            {index > 0 && " "}
            <span>
              {index === 0 && (
                <img
                  src={item.icon}
                  alt=""
                  className={`logo ${item.style || ""}`}
                />
              )}
              {word}
              {item.region && index === words.length - 1 && (
                <RegionFlag
                  code={item.region}
                  label={t(`regions.${item.region}`)}
                />
              )}
            </span>
          </React.Fragment>
        ))}
      </Institution>
    );
  });
};

export default InlineNames;

import React from "react";
import styled from "styled-components";
import cuhk from "@src/static/institutions/cuhk.png";
import hust from "@src/static/institutions/hust.png";
import imperial from "@src/static/institutions/imperial.png";

// Icons from www.cuhk.edu.hk/english/images/fav-icons/favicon-96x96.png,
// gs.hust.edu.cn/img/logo.png and profiles.imperial.ac.uk/favicon.ico.
const schools = [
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
];

const byName = new Map(
  schools.flatMap((school) => school.names.map((name) => [name, school])),
);
const names = new RegExp(`(${[...byName.keys()].join("|")})`);

const School = styled.a`
  &:lang(zh) {
    margin-inline-start: 0.15em;
  }
  span {
    white-space: nowrap;
  }
  img {
    width: 1.05em;
    height: 1.05em;
    margin-inline-end: 0.24em;
    vertical-align: -0.16em;
    object-fit: contain;
  }
  /* The HUST seal occupies the left end of the university wordmark. */
  img.seal {
    width: 1.38em;
    object-fit: cover;
    object-position: left;
  }
  img.monogram {
    width: 0.95em;
    height: 0.95em;
    border-radius: 0.14em;
    vertical-align: -0.1em;
  }
`;

const SchoolNames = ({ children }) =>
  children.split(names).map((text, i) => {
    const school = byName.get(text);
    if (!school) return text;
    const first = text.split(" ")[0];
    return (
      <School key={i} href={school.href}>
        <span>
          <img src={school.icon} alt="" className={school.style} />
          {first}
        </span>
        {text.slice(first.length)}
      </School>
    );
  });

export default SchoolNames;

import React from "react";
import { useTranslation } from "gatsby-plugin-react-i18next";
import styled from "styled-components";

import { CardText } from "@common/Card";
import Button, { IconButton } from "@common/Button";
import { ResearchLinks } from "../Research/ResearchTemplate.style";

const PatentCardWrapper = styled.div`
  position: relative;

  background-color: ${(props) => props.theme.secondaryColor};
  border-radius: 10px;
  padding: 30px;
  height: 280px;

  box-shadow: ${(p) => p.theme.shadowSmall};

  .patent__links {
    position: absolute;
    bottom: 20px;
  }
`;

const PatentCard = ({
  id,
  title,
  number,
  status,
  date,
  inventor,
  links,
  description,
}) => {
  const { t } = useTranslation();

  return (
    <PatentCardWrapper key={id}>
      <h4>{title}</h4>
      <CardText>
        {number} | {status} {date}
      </CardText>
      <CardText>
        {t("patents.inventors")}: {inventor}
      </CardText>
      <ResearchLinks className="patent__links">
        {links && links.src && (
          <Button
            target="_blank"
            rel="noopener noreferrer"
            as="a"
            href={links.src}
          >
            {t("patents.see-patent")}
          </Button>
        )}
        {links && links.file && (
          <IconButton
            label="file"
            icon={["fas", "file-pdf"]}
            href={links.file}
          />
        )}
      </ResearchLinks>
    </PatentCardWrapper>
  );
};

export default PatentCard;

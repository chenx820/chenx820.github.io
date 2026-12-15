import React from "react";
import styled from "styled-components";

// Local 4:3 assets from flag-icons 7.3.2. See /flags/LICENSE.txt.
const Flag = styled.img`
  display: inline-block;
  width: 1.12em;
  height: 0.84em;
  vertical-align: -0.07em;
  border-radius: 0.12em;
  box-shadow: 0 0 0 1px rgba(125, 135, 148, 0.2);
`;

const RegionFlag = ({ code, label }) =>
  code ? (
    <Flag src={`/flags/${code}.svg`} alt={label || ""} title={label} />
  ) : null;

export default RegionFlag;

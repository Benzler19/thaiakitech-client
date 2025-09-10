import React from "react";
import styled from "styled-components";

const CustomInput = styled.input`
  &::file-selector-button {
    margin-right: 20px;
    border: none;
    background: darkblue;
    padding: 10px 20px;
    marginLeft: 20px;
    border-radius: 10px;
    color: #fff;
    cursor: pointer;
    transition: background 0.2s ease-in-out;

    &:hover {
      background: Blue;
    }
  }
`;

class UploadFile extends React.Component {
  render() {
    return (
      <div>
        <CustomInput
          type="file"
          accept="image/*"
          onChange={this.props.onChange}
        />
      </div>
    );
  }
}

export default UploadFile;

import React from "react";
import { StyledButton } from "../../Style/Button.styled";
export default function Home() {
  return (
    <div className="home">
      <h1>Home page</h1>
      <div>
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Nesciunt
          odit ducimus libero laborum eligendi, totam ex laboriosam, eos iste
          labore rem. Cum autem deleniti quasi, ullam pariatur rerum ratione
          voluptatum?
        </p>
        <p>
          Lorem ipsum, dolor sit amet consectetur adipisicing elit. Repudiandae
          quidem quia reiciendis quos odio rem eligendi nam distinctio dicta
          porro magni doloremque accusantium qui eveniet ea minima, veniam
          nesciunt facilis.
        </p>
      </div>
      <StyledButton>Click Me</StyledButton>
    </div>
  );
}

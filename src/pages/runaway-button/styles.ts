import styled from "styled-components";

export const ButtonWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 80vh;
`;

export const RunawayButton = styled.button`
  position: absolute;
  transform: translate(-50%, -50%);
  padding: 1rem 2rem;
  background-color: ${({ theme }) => theme.colors.coral};
  color: ${({ theme }) => theme.colors.white};
  border: none;
  border-radius: 5px;
  cursor: pointer;
  transition: top 0.3s ease, left 0.3s ease, box-shadow 0.3s ease;
  font-size: 1.5rem;
  box-shadow: 0 5px 15px rgba(0, 0, 0, 0.3);

  &:hover {
    background-color: ${({ theme }) => theme.colors.coral40};
    box-shadow: 0 10px 20px rgba(0, 0, 0, 0.5);
  }
`;

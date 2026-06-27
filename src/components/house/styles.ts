import styled from 'styled-components';

export const StyledHouse = styled.div<{ $color: string }>`
  width: calc(600vh / 15);
  height: calc(600vh / 15);
  border: solid 1px #ccc;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${({ $color }) => $color};

  > div {
    width: calc(600vh / 20);
    height: calc(600vh / 20);
    background-color: #fff;
    display: flex;
    flex-wrap: wrap;

    > div {
      width: 50%;
      display: flex;
      justify-content: center;
      align-items: center;

      > button {
        width: 60px;
        height: 60px;
      }
    }
  }
`;

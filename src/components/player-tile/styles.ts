import styled from 'styled-components';
import { HouseType } from '../../types';
import { getColor } from '../../utils/colors';

export const StyledPlayerTile = styled.button<{
  $house: HouseType;
}>`
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: solid 1px #ccc;
  display: flex;
  justify-content: center;
  align-items: center;

  background-color: ${({ $house }) => getColor($house)};

  > p {
    font-size: 10px;
    color: #fff;
  }
`;

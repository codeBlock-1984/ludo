import styled from 'styled-components';
import { DisplayType, HouseType } from '../../types';
import { getColor } from '../../utils/colors';

export const StyledTile = styled.div<{
  $house?: HouseType;
  $display?: DisplayType;
}>`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: calc(100vh / 15);
  height: calc(100vh / 15);
  border: solid 1px #ccc;

  background-color: ${({ $house }) =>
    $house ? getColor($house) : '#fff'};

  > p {
    position: absolute;
    left: 0px;
    top: 0px;
    font-size: 8px;
  }

  > button {
    margin-left: -25px;
  }

  &:hover > button {
    margin-left: -20px;
  }
`;

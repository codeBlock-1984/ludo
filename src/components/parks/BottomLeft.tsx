import { TileItem, TilesType } from '../../types';
import { House } from '../house/House';
import { Tiles } from '../tiles/Tiles';
import * as S from './styles';

const rowTiles = [
  new TileItem(51),
  new TileItem(50),
  new TileItem(49),
  new TileItem(48),
  new TileItem(47),
  new TileItem(46),
] as TilesType;

const columnTiles = [
  new TileItem(45),
  new TileItem(44),
  new TileItem(43),
  new TileItem(42),
  new TileItem(41, 'blue', 1),
  new TileItem(40),
] as TilesType;

export const BottomLeft = () => {
  return (
    <S.BottomLeftWrapper>
      <div>
        <Tiles variant="row" tiles={rowTiles} />
        <House type="blue" />
      </div>
      <Tiles variant="column" tiles={columnTiles} />
    </S.BottomLeftWrapper>
  );
};

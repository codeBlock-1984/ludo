import { TileItem, TilesType } from '../../types';
import { House } from '../house/House';
import { Tiles } from '../tiles/Tiles';
import * as S from './styles';

const columnTiles = [
  new TileItem(33),
  new TileItem(34),
  new TileItem(35),
  new TileItem(36),
  new TileItem(37),
  new TileItem(38),
] as TilesType;

const rowTiles = [
  new TileItem(32),
  new TileItem(31),
  new TileItem(30),
  new TileItem(29),
  new TileItem(28, 'green', 1),
  new TileItem(27),
] as TilesType;

export const BottomRight = () => {
  return (
    <S.BottomRightWrapper>
      <Tiles variant="column" tiles={columnTiles} />
      <div>
        <Tiles variant="row" tiles={rowTiles} />
        <House type="green" />
      </div>
    </S.BottomRightWrapper>
  );
};

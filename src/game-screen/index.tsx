import {
  BottomLeft,
  BottomRight,
  GameInfo,
  Tiles,
  TopLeft,
  TopRight,
} from '../components';
import { useGameStore } from '../store/useGameStore';
import { TileItem, TilesType } from '../types';
import * as S from './styles';

const topColumnTiles = [
  new TileItem(13),
  new TileItem(58, 'yellow', 1),
  new TileItem(59, 'yellow', 1),
  new TileItem(60, 'yellow', 1),
  new TileItem(61, 'yellow', 1),
  new TileItem(62, 'yellow', 1),
] as TilesType;

const bottomColumnTiles = [
  new TileItem(72, 'blue', 1),
  new TileItem(71, 'blue', 1),
  new TileItem(70, 'blue', 1),
  new TileItem(69, 'blue', 1),
  new TileItem(68, 'blue', 1),
  new TileItem(39),
] as TilesType;

const leftRowTiles = [
  new TileItem(52),
  new TileItem(53, 'red', 1),
  new TileItem(54, 'red', 1),
  new TileItem(55, 'red', 1),
  new TileItem(56, 'red', 1),
  new TileItem(57, 'red', 1),
] as TilesType;

const rightRowTiles = [
  new TileItem(67, 'green', 1),
  new TileItem(66, 'green', 1),
  new TileItem(65, 'green', 1),
  new TileItem(64, 'green', 1),
  new TileItem(63, 'green', 1),
  new TileItem(26),
] as TilesType;

export const GameScreen = () => {
  const gameStore = useGameStore((store) => store.board);

  return (
    <S.ScreenLayout>
      <div className="game-container">
        <div className="game-container-row align-start">
          <TopLeft />
          <Tiles variant="column" tiles={topColumnTiles} />
          <TopRight />
        </div>

        <div className="game-container-mid">
          <Tiles variant="row" tiles={leftRowTiles} />
          <Tiles variant="row" tiles={rightRowTiles} />
        </div>

        <div className="game-container-row align-end">
          <BottomLeft />
          <Tiles variant="column" tiles={bottomColumnTiles} />
          <BottomRight />
        </div>
      </div>

      <div className="game-info">
        <GameInfo />
      </div>
    </S.ScreenLayout>
  );
};

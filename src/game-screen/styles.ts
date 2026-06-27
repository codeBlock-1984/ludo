import styled from 'styled-components';

export const ScreenLayout = styled.div`
  width: 100vw;
  height: 100vh;
  display: flex;

  .game-container {
    width: 100vh;
    height: 100vh;
  }

  .game-container-row {
    display: flex;
    flex-wrap: wrap;
  }

  .align-end {
    align-items: flex-end;
  }

  .align-start {
    align-items: flex-start;
  }

  .game-container-mid {
    display: flex;
    justify-content: space-between;
    width: 100%;
  }

  .game-info {
    width: calc(100vw - 100vh);
    height: 100vh;
  }
`;

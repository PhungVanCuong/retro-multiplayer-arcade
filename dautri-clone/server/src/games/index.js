import { BaseGameRoom } from '../rooms/BaseGameRoom.js';
import {
  caroEngine,
  chessEngine,
  coTuongEngine,
  oaqEngine,
  battleshipEngine,
} from './boardGames.js';
import {
  bowlingEngine,
  poolEngine,
  coCaNguaEngine,
} from './physicsGames.js';
import {
  dominoEngine,
  unoEngine,
  tienLenEngine,
  pokerEngine,
} from './cardGames1.js';
import {
  baiBipEngine,
  meoNoEngine,
  daoChinhEngine,
  scoundrelEngine,
} from './cardGames2.js';
import {
  coTyPhuEngine,
  khaiHoangEngine,
  carcassonneEngine,
  loanTrieuEngine,
} from './strategyGames.js';
import {
  noiTuEngine,
  undercoverEngine,
  veDoanEngine,
  batTranEngine,
  maSoiEngine,
  hoSoMatEngine,
  loToEngine,
} from './partySocialGames.js';

export const GAME_ENGINES = {
  caro: caroEngine,
  chess: chessEngine,
  'co-tuong': coTuongEngine,
  'o-an-quan': oaqEngine,
  battleship: battleshipEngine,
  bowling: bowlingEngine,
  pool: poolEngine,
  'co-ca-ngua': coCaNguaEngine,
  domino: dominoEngine,
  uno: unoEngine,
  'tien-len': tienLenEngine,
  poker: pokerEngine,
  'bai-bip': baiBipEngine,
  'meo-no': meoNoEngine,
  'dao-chinh': daoChinhEngine,
  scoundrel: scoundrelEngine,
  'co-ty-phu': coTyPhuEngine,
  'khai-hoang': khaiHoangEngine,
  carcassonne: carcassonneEngine,
  'loan-trieu': loanTrieuEngine,
  'noi-tu': noiTuEngine,
  undercover: undercoverEngine,
  've-doan': veDoanEngine,
  'bat-tran': batTranEngine,
  'ma-soi': maSoiEngine,
  'ho-so-mat': hoSoMatEngine,
  'lo-to': loToEngine,
};

export function createGameRoomClass(gameId, engine) {
  return class GameRoomInstance extends BaseGameRoom {
    constructor() {
      super();
      this.engine = engine;
    }
  };
}

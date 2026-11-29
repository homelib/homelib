import {type Light, type PetFeeder, type SmartSpeaker} from '@homelib/core';
import {createHeartbeat, whenever} from '@homelib/utils';
import ms from 'ms';

export function setupPetFeederReminder({
  lights,
  feeder,
  speaker,
}: {
  lights: Light[];
  feeder: PetFeeder;
  speaker: SmartSpeaker;
}): void {
  const heartbeat = createHeartbeat(ms('15m'));

  whenever(() => feeder.ready && speaker.ready).autorun(() => {
    // 多组灯（大概是大小灯）任意未开，说明客厅大概没人（单开一般是留灯），不提醒。
    if (lights.some(light => !light.on)) {
      return;
    }

    if (feeder.foodLevel === 'low') {
      speaker.speak('宠物喂食器余粮不足，请及时添粮。');
      heartbeat();
    }
  });
}

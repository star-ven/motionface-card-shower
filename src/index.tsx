import {Composition, registerRoot} from 'remotion';
import {CardShower} from './CardShower';

const Root = () => <>
  <Composition
    id="CardShower"
    component={CardShower}
    durationInFrames={65}
    fps={25}
    width={720}
    height={1280}
    defaultProps={{
      display: 'prompt' as const,
      heading: 'Опиши момент,\nкогда ты понял(а),\nчто влюблен(а)',
    }}
  />
  <Composition
    id="EpisodeOpening"
    component={CardShower}
    durationInFrames={78}
    fps={30}
    width={1080}
    height={1920}
    defaultProps={{
      display: 'headline' as const,
      eyebrow: '12 月 8 日早盘',
      heading: '江淮汽车\n涨停',
      supportingLine: '600418.SH  ·  +10.00%',
    }}
  />
</>;

registerRoot(Root);

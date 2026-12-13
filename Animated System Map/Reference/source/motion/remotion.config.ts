import {Config} from '@remotion/cli/config';
Config.setEntryPoint('src/index.tsx');
Config.setVideoImageFormat('png');
Config.setCrf(14);
Config.setPixelFormat('yuv420p');

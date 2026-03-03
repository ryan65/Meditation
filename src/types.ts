export interface Timer {
  id: string;
  name: string;
  durationSeconds: number;
  startGongId: string;
  endGongId: string;
}

export interface GongAsset {
  id: string;
  label: string;
  file: number; // return value of require()
}

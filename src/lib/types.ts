export type Bin = {
  id: number;
  removed: boolean;
};

export type Agent = {
  id: number;
  x: number;
  y: number;
  angle: number;
  targetX: number;
  targetY: number;
  type: string;
  interfaces: number;
  sensorArray: {
    x: number;
    y: number;
    angle: number;
    data_points: number;
  };
  moving: boolean;
  color: string;
};

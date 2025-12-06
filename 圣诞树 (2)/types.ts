export enum TreeState {
  SCATTERED = 'SCATTERED',
  TREE_SHAPE = 'TREE_SHAPE'
}

export interface PositionData {
  scatter: Float32Array;
  tree: Float32Array;
  colors?: Float32Array;
  scales?: Float32Array;
}

// Add global type definitions for React Three Fiber elements
declare global {
  namespace JSX {
    interface IntrinsicElements {
      ambientLight: any;
      boxGeometry: any;
      bufferAttribute: any;
      bufferGeometry: any;
      group: any;
      instancedMesh: any;
      meshStandardMaterial: any;
      pointLight: any;
      points: any;
      shaderMaterial: any;
      sphereGeometry: any;
      spotLight: any;
    }
  }
}
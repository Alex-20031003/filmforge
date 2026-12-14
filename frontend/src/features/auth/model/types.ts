export interface LoginResponse {
  data: {
    kind: 'authenticated' | 'activationRequired'
  }
}

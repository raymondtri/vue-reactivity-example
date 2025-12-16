export enum CodeType {
  Percentage,
  FixedAmount,
}

export type Code = {
  code: string
  discount: number
  type: CodeType
  priority: number
}

// TODO would be nice to make a constructor or guards or something
// so that we don't accidentally do something like >1.0 with a percentage discount

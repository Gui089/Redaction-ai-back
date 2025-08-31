

export interface IRedactionService {
  correctionRedaction(text:string): Promise<string>;
}
import { ApiProperty } from '@nestjs/swagger';

export class EvmTransactionDto {
  @ApiProperty({ description: 'Transaction hash' })
  hash: string;

  @ApiProperty({ description: 'To address' })
  to: string;

  @ApiProperty({ description: 'From address' })
  from: string;

  @ApiProperty({ description: 'Transaction value' })
  value: string;

  @ApiProperty({ description: 'Transaction input data' })
  input: string;

  @ApiProperty({ description: 'Max fee per gas' })
  maxFeePerGas: string;

  @ApiProperty({ description: 'Max priority fee per gas' })
  maxPriorityFeePerGas: string;

  @ApiProperty({ description: 'Gas price' })
  gasPrice: string;
}

import { ApiProperty } from '@nestjs/swagger';

export class CosmosBlockDto {
  @ApiProperty({ description: 'Block height' })
  height: string;

  @ApiProperty({ description: 'Block time' })
  time: string;

  @ApiProperty({ description: 'Block hash' })
  hash: string;

  @ApiProperty({ description: 'Proposer address' })
  proposedAddress: string;
}

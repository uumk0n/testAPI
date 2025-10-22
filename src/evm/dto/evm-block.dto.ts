import { ApiProperty } from '@nestjs/swagger';

export class EvmBlockDto {
  @ApiProperty({ description: 'Block height' })
  height: string;

  @ApiProperty({ description: 'Block hash' })
  hash: string;

  @ApiProperty({ description: 'Parent block hash' })
  parentHash: string;

  @ApiProperty({ description: 'Gas limit' })
  gasLimit: string;

  @ApiProperty({ description: 'Gas used' })
  gasUsed: string;

  @ApiProperty({ description: 'Block size' })
  size: string;
}

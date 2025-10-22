import { Controller, Get, Param, ParseIntPipe } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { EvmService } from './evm.service';
import { EvmBlockDto } from './dto/evm-block.dto';
import { EvmTransactionDto } from './dto/evm-transaction.dto';

@ApiTags('EVM')
@Controller('evm')
export class EvmController {
  constructor(private readonly evmService: EvmService) {}

  @Get('block/:height')
  @ApiOperation({ summary: 'Get EVM block by height' })
  @ApiParam({ name: 'height', description: 'Block height', type: 'string' })
  @ApiResponse({ status: 200, description: 'Block data', type: EvmBlockDto })
  @ApiResponse({ status: 404, description: 'Block not found' })
  async getBlock(@Param('height') height: string): Promise<EvmBlockDto> {
    return this.evmService.getBlock(height);
  }

  @Get('transactions/:hash')
  @ApiOperation({ summary: 'Get EVM transaction by hash' })
  @ApiParam({ name: 'hash', description: 'Transaction hash', type: 'string' })
  @ApiResponse({ status: 200, description: 'Transaction data', type: EvmTransactionDto })
  @ApiResponse({ status: 404, description: 'Transaction not found' })
  async getTransaction(@Param('hash') hash: string): Promise<EvmTransactionDto> {
    return this.evmService.getTransaction(hash);
  }
}

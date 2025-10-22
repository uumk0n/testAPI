import { Controller, Get, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiParam, ApiResponse } from '@nestjs/swagger';
import { CosmosService } from './cosmos.service';
import { CosmosBlockDto } from './dto/cosmos-block.dto';
import { CosmosTransactionDto } from './dto/cosmos-transaction.dto';

@ApiTags('Cosmos')
@Controller('cosmos')
export class CosmosController {
  constructor(private readonly cosmosService: CosmosService) {}

  @Get('block/:height')
  @ApiOperation({ summary: 'Get Cosmos block by height' })
  @ApiParam({ name: 'height', description: 'Block height', type: 'string' })
  @ApiResponse({ status: 200, description: 'Block data', type: CosmosBlockDto })
  @ApiResponse({ status: 404, description: 'Block not found' })
  async getBlock(@Param('height') height: string): Promise<CosmosBlockDto> {
    return this.cosmosService.getBlock(height);
  }

  @Get('transactions/:hash')
  @ApiOperation({ summary: 'Get Cosmos transaction by hash' })
  @ApiParam({ name: 'hash', description: 'Transaction hash', type: 'string' })
  @ApiResponse({ status: 200, description: 'Transaction data', type: CosmosTransactionDto })
  @ApiResponse({ status: 404, description: 'Transaction not found' })
  async getTransaction(@Param('hash') hash: string): Promise<CosmosTransactionDto> {
    return this.cosmosService.getTransaction(hash);
  }
}

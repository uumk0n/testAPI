import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import { CosmosBlockDto } from './dto/cosmos-block.dto';
import { CosmosTransactionDto } from './dto/cosmos-transaction.dto';

@Injectable()
export class CosmosService {
  private readonly rpcUrl = 'https://sei-m.rpc.n0ok.net:443';

  async getBlock(height: string): Promise<CosmosBlockDto> {
    try {
      const response = await axios.get(
        `${this.rpcUrl}/block?height=${height}`,
      );

      if (!response.data.result) {
        throw new HttpException('Block not found', HttpStatus.NOT_FOUND);
      }

      const block = response.data.result.block;
      const blockId = response.data.result.block_id;

      return {
        height: block.header.height,
        time: block.header.time,
        hash: blockId.hash,
        proposedAddress: block.header.proposer_address,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to fetch Cosmos block',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getTransaction(hash: string): Promise<CosmosTransactionDto> {
    try {
      const response = await axios.get(
        `${this.rpcUrl}/tx?hash=0x${hash}`,
      );

      if (!response.data.result) {
        throw new HttpException('Transaction not found', HttpStatus.NOT_FOUND);
      }

      const tx = response.data.result.tx;
      const txResult = response.data.result.tx_result;

      return {
        hash: response.data.result.hash,
        height: txResult.height,
        time: response.data.result.timestamp,
        gasUsed: txResult.gas_used,
        gasWanted: txResult.gas_wanted,
        fee: JSON.stringify(tx.auth_info.fee.amount),
        sender: tx.body.messages[0]?.from || 'unknown',
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to fetch Cosmos transaction',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

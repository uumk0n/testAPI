import { Injectable, HttpException, HttpStatus } from '@nestjs/common';
import axios from 'axios';
import { EvmBlockDto } from './dto/evm-block.dto';
import { EvmTransactionDto } from './dto/evm-transaction.dto';

@Injectable()
export class EvmService {
  private readonly rpcUrl = 'https://sei-evm-rpc.publicnode.com';

  async getBlock(height: string): Promise<EvmBlockDto> {
    try {
      const response = await axios.post(this.rpcUrl, {
        jsonrpc: '2.0',
        method: 'eth_getBlockByNumber',
        params: [`0x${parseInt(height).toString(16)}`, false],
        id: 1,
      });

      if (response.data.error) {
        throw new HttpException(
          `EVM RPC Error: ${response.data.error.message}`,
          HttpStatus.BAD_REQUEST,
        );
      }

      const block = response.data.result;
      if (!block) {
        throw new HttpException('Block not found', HttpStatus.NOT_FOUND);
      }

      return {
        height: parseInt(block.number, 16).toString(),
        hash: block.hash,
        parentHash: block.parentHash,
        gasLimit: block.gasLimit,
        gasUsed: block.gasUsed,
        size: block.size,
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to fetch EVM block',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }

  async getTransaction(hash: string): Promise<EvmTransactionDto> {
    try {
      const response = await axios.post(this.rpcUrl, {
        jsonrpc: '2.0',
        method: 'eth_getTransactionByHash',
        params: [hash],
        id: 1,
      });

      if (response.data.error) {
        throw new HttpException(
          `EVM RPC Error: ${response.data.error.message}`,
          HttpStatus.BAD_REQUEST,
        );
      }

      const tx = response.data.result;
      if (!tx) {
        throw new HttpException('Transaction not found', HttpStatus.NOT_FOUND);
      }

      return {
        hash: tx.hash,
        to: tx.to,
        from: tx.from,
        value: tx.value,
        input: tx.input,
        maxFeePerGas: tx.maxFeePerGas || '0x0',
        maxPriorityFeePerGas: tx.maxPriorityFeePerGas || '0x0',
        gasPrice: tx.gasPrice || '0x0',
      };
    } catch (error) {
      if (error instanceof HttpException) {
        throw error;
      }
      throw new HttpException(
        'Failed to fetch EVM transaction',
        HttpStatus.INTERNAL_SERVER_ERROR,
      );
    }
  }
}

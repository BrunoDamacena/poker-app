import {
  ConflictException,
  InternalServerErrorException,
  NotFoundException,
} from '@nestjs/common';
import { CONFLICT_MESSAGE, NOT_FOUND_MESSAGE } from './error-messages';

const errorKeywordsMap: Array<{
  keyword: string;
  exception: new (message?: string) => Error;
  message: string;
}> = [
  {
    keyword: 'duplicate key',
    exception: ConflictException,
    message: CONFLICT_MESSAGE,
  },
  {
    keyword: 'could not find any entity of type',
    exception: NotFoundException,
    message: NOT_FOUND_MESSAGE,
  },
];

export default (e) => {
  const errorMessage = (e as Error).message.toLowerCase() || '';

  console.log(errorMessage);

  for (const { keyword, exception, message } of errorKeywordsMap) {
    if (errorMessage.includes(keyword)) {
      throw new exception(message);
    }
  }
  throw new InternalServerErrorException('An unexpected error occurred.');
};

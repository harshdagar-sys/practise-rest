import { Controller, Get, Param } from '@nestjs/common';
import { UsersService } from './users.service';
import { ApiOperation, ApiParam, ApiTags } from '@nestjs/swagger';



@ApiTags('Users')
@Controller('users')
export class UsersController {
    constructor(private readonly userService: UsersService) { }


    @Get()
    @ApiOperation({summary:'Get all users',description:'Get All user '})
    getAllUsers() {
        return this.userService.findAll();
    }


    @Get(':id')
    @ApiOperation({summary:'Get user by ID',description:'Get user information by user Id'})
    @ApiParam({name:'id',description:'Id'})
    getUserById(
        @Param('id') id: string
    ) {
        return this.userService.findById(+id)
    }


}

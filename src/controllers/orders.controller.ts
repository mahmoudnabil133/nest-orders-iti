import { Controller, Get, Post, Patch, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { CreateOrderDto } from 'src/dto/create-order.dto';
import { UpdateOrderDto } from 'src/dto/update-order.dto';
import { JwtAuthGuard } from 'src/services/jwt-auth.guard';
import { OrdersService } from 'src/services/orders.service';

@Controller('users/:userId/orders')
export class OrdersController {
    constructor(private readonly ordersService: OrdersService) { }

    // Open read routes
    @Get()
    findAll(@Param('userId') userId: string) {
        return this.ordersService.findAllByUser(userId);
    }

    @Get(':orderId')
    findOne(@Param('userId') userId: string, @Param('orderId') orderId: string) {
        return this.ordersService.findOneByUser(userId, orderId);
    }

    // Guarded mutation routes
    @Post()
    @UseGuards(JwtAuthGuard)
    create(@Param('userId') userId: string, @Body() createOrderDto: CreateOrderDto) {
        return this.ordersService.create(userId, createOrderDto);
    }

    @Patch(':orderId')
    @UseGuards(JwtAuthGuard)
    update(
        @Param('userId') userId: string,
        @Param('orderId') orderId: string,
        @Body() updateOrderDto: UpdateOrderDto,
    ) {
        return this.ordersService.update(userId, orderId, updateOrderDto);
    }

    @Delete(':orderId')
    @UseGuards(JwtAuthGuard)
    remove(@Param('userId') userId: string, @Param('orderId') orderId: string) {
        return this.ordersService.remove(userId, orderId);
    }
}
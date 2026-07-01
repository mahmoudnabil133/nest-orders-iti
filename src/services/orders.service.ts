import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model, Types } from 'mongoose';
import { CreateOrderDto } from 'src/dto/create-order.dto';
import { UpdateOrderDto } from 'src/dto/update-order.dto';
import { Order } from 'src/models/order.schema';

@Injectable()
export class OrdersService {
    constructor(@InjectModel(Order.name) private orderModel: Model<Order>) { }

    async create(userId: string, createOrderDto: CreateOrderDto): Promise<Order> {
        const newOrder = new this.orderModel({
            ...createOrderDto,
            userId: new Types.ObjectId(userId),
        });
        return newOrder.save();
    }

    async findAllByUser(userId: string): Promise<Order[]> {
        return this.orderModel.find({ userId: new Types.ObjectId(userId) }).exec();
    }

    async findOneByUser(userId: string, orderId: string): Promise<Order> {
        const order = await this.orderModel.findOne({ _id: orderId, userId: new Types.ObjectId(userId) }).exec();
        if (!order) throw new NotFoundException('Order not found for this user');
        return order;
    }

    async update(userId: string, orderId: string, updateOrderDto: UpdateOrderDto): Promise<Order> {
        const updatedOrder = await this.orderModel.findOneAndUpdate(
            { _id: orderId, userId: new Types.ObjectId(userId) },
            updateOrderDto,
            { new: true }
        ).exec();
        if (!updatedOrder) throw new NotFoundException('Order not found or unauthorized');
        return updatedOrder;
    }

    async remove(userId: string, orderId: string): Promise<void> {
        const result = await this.orderModel.deleteOne({ _id: orderId, userId: new Types.ObjectId(userId) }).exec();
        if (result.deletedCount === 0) throw new NotFoundException('Order not found or unauthorized');
    }
}
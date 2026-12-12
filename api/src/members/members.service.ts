
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateMemberDto } from './dto/create-member.dto.js';
import { UpdateMemberDto } from './dto/update-member.dto.js';

export interface Member {
  id: number;
  memberCode: string;
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dateOfBirth: string;
  address: string;
  registeredAt: string;
  registeredBy: number;
}

@Injectable()
export class MembersService {
  private members: Member[] = [
    {
      id: 1, memberCode: 'GM001', fullName: 'Dara Sok',
      email: 'dara@gmail.com', phone: '012345678',
      gender: 'Male', dateOfBirth: '2001-05-12',
      address: 'Phnom Penh', registeredAt: '2026-11-01',
      registeredBy: 2,
    },
    {
      id: 2, memberCode: 'GM002', fullName: 'Sophea Chan',
      email: 'sophea@gmail.com', phone: '098765432',
      gender: 'Female', dateOfBirth: '2002-08-20',
      address: 'Phnom Penh', registeredAt: '2026-11-05',
      registeredBy: 2,
    },
    {
      id: 3, memberCode: 'GM003', fullName: 'Vannak Chea',
      email: 'vannak@gmail.com', phone: '096123456',
      gender: 'Male', dateOfBirth: '1999-03-15',
      address: 'Kandal', registeredAt: '2026-11-10',
      registeredBy: 1,
    },
    {
      id: 4, memberCode: 'GM92910', fullName: 'sasa',
      email: 'sasa@gmail.com', phone: '02346380',
      gender: 'Male', dateOfBirth: '2026-11-17',
      address: '--', registeredAt: '2026-11-26',
      registeredBy: 1,
    },
    {
      id: 5, memberCode: 'GM78620', fullName: 'victor',
      email: 'fagh@gmail.com', phone: '0976485278',
      gender: 'Female', dateOfBirth: '2006-06-05',
      address: 'pp', registeredAt: '2026-11-27',
      registeredBy: 1,
    },
  ];

  findAll(): Member[] {
    return this.members;
  }

  findOne(id: number): Member {
    const member = this.members.find((m) => m.id === id);
    if (!member) throw new NotFoundException('Member not found');
    return member;
  }

  create(dto: CreateMemberDto): Member {
    if (this.members.some((m) => m.email === dto.email)) {
      throw new ConflictException('Email already exists');
    }

    const id = Math.max(0, ...this.members.map((m) => m.id)) + 1;

    const member: Member = {
      id,
      memberCode: `GM${String(id).padStart(3, '0')}`,
      ...dto,
      registeredAt: new Date().toISOString().split('T')[0],
      registeredBy: 1, // Temporary until JWT authentication in Week 8
    };

    this.members.push(member);
    return member;
  }

  update(id: number, dto: UpdateMemberDto): Member {
    const member = this.findOne(id);

    if (
      dto.email &&
      this.members.some((m) => m.email === dto.email && m.id !== id)
    ) {
      throw new ConflictException('Email already exists');
    }

    Object.assign(member, dto);
    return member;
  }

  remove(id: number): void {
    this.findOne(id);
    this.members = this.members.filter((m) => m.id !== id);
  }
}

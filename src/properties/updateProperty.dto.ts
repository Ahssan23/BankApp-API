import { PartialType } from "@nestjs/mapped-types";
import { PropertyDto } from "./property.dto";


export class UpdatePropertyDto extends PartialType(PropertyDto){}



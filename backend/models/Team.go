package models

import (
	"time"
	"gorm.io/gorm"
)

type Team struct {
	ID           int64          `gorm:"primaryKey;autoIncrement" json:"id"`
	Bio          string         `gorm:"type:text" json:"bio"`
	DisplayOrder int            `gorm:"default:0" json:"display_order"`
	IsActive     bool           `gorm:"default:true" json:"is_active"`
	Linkedin     string         `gorm:"type:varchar(255)" json:"linkedin"`
	Name         string         `gorm:"type:varchar(100);not null" json:"name"`
	PhotoURL     string         `gorm:"type:varchar(255)" json:"photo_url"`
	Role         string         `gorm:"type:varchar(100);not null" json:"role"`
	CreatedAt    time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt    time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt    gorm.DeletedAt `gorm:"index" json:"-"`
}

func (Team) TableName() string {
	return "teams"
}

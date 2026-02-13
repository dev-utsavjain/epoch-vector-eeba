package models

import (
	"time"
	"gorm.io/gorm"
)

type Feature struct {
	ID           int64          `gorm:"primaryKey;autoIncrement" json:"id"`
	Category     string         `gorm:"type:varchar(50)" json:"category"`
	Description  string         `gorm:"type:text;not null" json:"description"`
	DisplayOrder int            `gorm:"default:0" json:"display_order"`
	Icon         string         `gorm:"type:varchar(50)" json:"icon"`
	IsActive     bool           `gorm:"default:true" json:"is_active"`
	Title        string         `gorm:"type:varchar(100);not null" json:"title"`
	CreatedAt    time.Time      `gorm:"autoCreateTime" json:"created_at"`
	UpdatedAt    time.Time      `gorm:"autoUpdateTime" json:"updated_at"`
	DeletedAt    gorm.DeletedAt `gorm:"index" json:"-"`
}

func (Feature) TableName() string {
	return "features"
}

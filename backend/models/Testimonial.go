package models

import (
	"time"
	"gorm.io/gorm"
)

type Testimonial struct {
	ID         int64          `gorm:"primaryKey;autoIncrement" json:"id"`
	Company    string         `gorm:"type:varchar(100)" json:"company"`
	Content    string         `gorm:"type:text;not null" json:"content"`
	IsFeatured bool           `gorm:"default:false" json:"is_featured"`
	Name       string         `gorm:"type:varchar(100);not null" json:"name"`
	PhotoURL   string         `gorm:"type:varchar(255)" json:"photo_url"`
	Rating     int            `gorm:"check:rating >= 1 AND rating <= 5" json:"rating"`
	Role       string         `gorm:"type:varchar(100)" json:"role"`
	CreatedAt  time.Time      `gorm:"autoCreateTime" json:"created_at"`
	DeletedAt  gorm.DeletedAt `gorm:"index" json:"-"`
}

func (Testimonial) TableName() string {
	return "testimonials"
}

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { SHOPPING_EVENTS, ShoppingEvent } from "@/data/events";
import { useFavorites } from "@/lib/favoritesContext";
import { 
  Calendar, 
  MapPin, 
  Star, 
  StarOff,
  Gift,
  User,
  Filter
} from "lucide-react";
import { motion } from "framer-motion";

type EventTag = '플리마켓' | '개러지세일' | '아울렛이벤트' | 'all';
type Region = '경기도' | '서울' | 'all';
type Period = 'thisWeek' | 'thisMonth' | 'all';

const TAG_COLORS: Record<string, string> = {
  '플리마켓': 'bg-purple-500/10 text-purple-600 border-purple-500/30',
  '개러지세일': 'bg-red-500/10 text-red-600 border-red-500/30',
  '아울렛이벤트': 'bg-blue-500/10 text-blue-600 border-blue-500/30',
};

const HOST_TYPE_ICONS: Record<string, typeof User> = {
  '브랜드': Gift,
  '인플루언서': User,
  '아울렛': MapPin,
};

export default function ShoppingAlerts() {
  const { favorites, favoriteCount, toggleFavorite, isFavorite } = useFavorites();
  const [tagFilter, setTagFilter] = useState<EventTag>('all');
  const [regionFilter, setRegionFilter] = useState<Region>('all');
  const [periodFilter, setPeriodFilter] = useState<Period>('all');

  const isInPeriod = (event: ShoppingEvent) => {
    if (periodFilter === 'all') return true;
    
    const now = new Date();
    const start = new Date(event.startDate);
    const end = new Date(event.endDate);

    if (periodFilter === 'thisWeek') {
      const weekEnd = new Date(now);
      weekEnd.setDate(now.getDate() + 7);
      return start <= weekEnd && end >= now;
    }

    if (periodFilter === 'thisMonth') {
      const monthEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);
      return start <= monthEnd && end >= now;
    }

    return true;
  };

  const filteredEvents = SHOPPING_EVENTS.filter(event => {
    if (tagFilter !== 'all' && event.tag !== tagFilter) return false;
    if (regionFilter !== 'all' && event.region !== regionFilter) return false;
    if (!isInPeriod(event)) return false;
    return true;
  });

  const formatDateRange = (start: string, end: string) => {
    const s = new Date(start);
    const e = new Date(end);
    const formatDate = (d: Date) => 
      `${d.getMonth() + 1}/${d.getDate()}`;
    
    if (start === end) {
      return formatDate(s);
    }
    return `${formatDate(s)} - ${formatDate(e)}`;
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-2 flex-wrap gap-4">
            <h1 className="text-3xl font-display font-bold">쇼핑 알림</h1>
            {favoriteCount > 0 && (
              <Badge variant="secondary" className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                관심 이벤트 {favoriteCount}개
              </Badge>
            )}
          </div>
          <p className="text-muted-foreground mb-6">
            플리마켓, 개러지세일, 아울렛 이벤트 정보를 한눈에!
          </p>

          <Card className="p-4 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <Filter className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm font-medium">필터</span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">태그</label>
                <Select value={tagFilter} onValueChange={(v: EventTag) => setTagFilter(v)}>
                  <SelectTrigger data-testid="filter-tag">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="플리마켓">플리마켓</SelectItem>
                    <SelectItem value="개러지세일">개러지세일</SelectItem>
                    <SelectItem value="아울렛이벤트">아울렛이벤트</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">지역</label>
                <Select value={regionFilter} onValueChange={(v: Region) => setRegionFilter(v)}>
                  <SelectTrigger data-testid="filter-region">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="경기도">경기도</SelectItem>
                    <SelectItem value="서울">서울</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm text-muted-foreground mb-2 block">기간</label>
                <Select value={periodFilter} onValueChange={(v: Period) => setPeriodFilter(v)}>
                  <SelectTrigger data-testid="filter-period">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">전체</SelectItem>
                    <SelectItem value="thisWeek">이번 주</SelectItem>
                    <SelectItem value="thisMonth">이번 달</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          <div className="space-y-4">
            {filteredEvents.length === 0 ? (
              <Card className="p-8 text-center">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                <p className="text-muted-foreground">조건에 맞는 이벤트가 없습니다.</p>
              </Card>
            ) : (
              filteredEvents.map((event, idx) => {
                const HostIcon = HOST_TYPE_ICONS[event.hostType] || User;
                const isEventFavorite = isFavorite(event.id);

                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                  >
                    <Card className="p-5" data-testid={`event-${event.id}`}>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2 flex-wrap">
                            <Badge variant="outline" className={TAG_COLORS[event.tag]}>
                              {event.tag}
                            </Badge>
                            <Badge variant="secondary" className="flex items-center gap-1">
                              <HostIcon className="w-3 h-3" />
                              {event.hostType}
                            </Badge>
                          </div>
                          
                          <h3 className="text-lg font-bold mb-2">{event.name}</h3>
                          
                          <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-3">
                            <span className="flex items-center gap-1">
                              <User className="w-3 h-3" />
                              {event.host}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="w-3 h-3" />
                              {formatDateRange(event.startDate, event.endDate)}
                            </span>
                            <span className="flex items-center gap-1">
                              <MapPin className="w-3 h-3" />
                              {event.location}
                            </span>
                          </div>

                          <p className="text-sm text-muted-foreground mb-3">
                            {event.description}
                          </p>

                          <div className="flex flex-wrap gap-2">
                            {event.benefits.map((benefit, i) => (
                              <Badge key={i} variant="secondary" className="flex items-center gap-1">
                                <Gift className="w-3 h-3" />
                                {benefit}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        <Button
                          variant={isEventFavorite ? "default" : "outline"}
                          size="icon"
                          onClick={() => toggleFavorite(event.id)}
                          data-testid={`button-favorite-${event.id}`}
                        >
                          {isEventFavorite ? (
                            <Star className="w-4 h-4 fill-current" />
                          ) : (
                            <StarOff className="w-4 h-4" />
                          )}
                        </Button>
                      </div>
                    </Card>
                  </motion.div>
                );
              })
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

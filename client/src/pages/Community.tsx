import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useQuery } from "@tanstack/react-query";
import { postsStorage, chatStorage, CommunityPost, ChatMessage } from "@/lib/localStorage";
import { 
  Plus, 
  MessageCircle, 
  Clock, 
  User, 
  Send,
  Store,
  Tag as TagIcon,
  Package,
  AlertTriangle
} from "lucide-react";
import { motion } from "framer-motion";
import type { Outlet } from "@shared/schema";

type PostTag = '재고제보' | '득템인증' | '세일정보';

const TAG_COLORS: Record<PostTag, string> = {
  '재고제보': 'bg-blue-500/10 text-blue-600 border-blue-500/30',
  '득템인증': 'bg-green-500/10 text-green-600 border-green-500/30',
  '세일정보': 'bg-orange-500/10 text-orange-600 border-orange-500/30',
};

export default function Community() {
  const [posts, setPosts] = useState<CommunityPost[]>([]);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [selectedPost, setSelectedPost] = useState<CommunityPost | null>(null);
  const [newComment, setNewComment] = useState("");
  const [chatInput, setChatInput] = useState("");
  const [isWriteOpen, setIsWriteOpen] = useState(false);

  const [newPost, setNewPost] = useState({
    title: "",
    tag: "재고제보" as PostTag,
    content: "",
    outletId: "",
    brand: "",
    size: "",
    stockQty: 0,
  });

  const { data: outlets } = useQuery<Outlet[]>({
    queryKey: ["/api/outlets"],
  });

  const { data: brands } = useQuery<string[]>({
    queryKey: ["/api/brands"],
  });

  useEffect(() => {
    setPosts(postsStorage.get());
    setMessages(chatStorage.get());
  }, []);

  const handleSubmitPost = () => {
    const outlet = outlets?.find(o => o.id === newPost.outletId);
    const post = postsStorage.add({
      ...newPost,
      outletName: outlet?.name,
      author: "익명" + Math.floor(Math.random() * 1000),
    });
    setPosts([post, ...posts]);
    setNewPost({
      title: "",
      tag: "재고제보",
      content: "",
      outletId: "",
      brand: "",
      size: "",
      stockQty: 0,
    });
    setIsWriteOpen(false);
  };

  const handleSubmitComment = () => {
    if (!selectedPost || !newComment.trim()) return;
    
    postsStorage.addComment(
      selectedPost.id, 
      newComment, 
      "익명" + Math.floor(Math.random() * 1000)
    );
    
    setPosts(postsStorage.get());
    setSelectedPost(postsStorage.get().find(p => p.id === selectedPost.id) || null);
    setNewComment("");
  };

  const handleSendChat = () => {
    if (!chatInput.trim()) return;
    
    chatStorage.add(chatInput, "나", true);
    setMessages(chatStorage.get());
    setChatInput("");

    setTimeout(() => {
      chatStorage.add(
        "안녕하세요! POC에서는 실시간 채팅이 아닌 데모 모드로 동작합니다.",
        "Size Hunter Bot",
        false
      );
      setMessages(chatStorage.get());
    }, 1000);
  };

  const formatDate = (dateStr: string) => {
    const date = new Date(dateStr);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return "방금 전";
    if (minutes < 60) return `${minutes}분 전`;
    if (hours < 24) return `${hours}시간 전`;
    return `${days}일 전`;
  };

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-display font-bold mb-2">커뮤니티</h1>
          <p className="text-muted-foreground mb-6">
            재고 정보를 공유하고 득템 인증을 해보세요!
          </p>

          <Tabs defaultValue="posts">
            <TabsList className="mb-6">
              <TabsTrigger value="posts" data-testid="tab-posts">게시판</TabsTrigger>
              <TabsTrigger value="chat" data-testid="tab-chat">채팅 (POC)</TabsTrigger>
            </TabsList>

            <TabsContent value="posts">
              <div className="flex justify-end mb-4">
                <Dialog open={isWriteOpen} onOpenChange={setIsWriteOpen}>
                  <DialogTrigger asChild>
                    <Button data-testid="button-write">
                      <Plus className="w-4 h-4 mr-2" />
                      글쓰기
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-lg">
                    <DialogHeader>
                      <DialogTitle>새 글 작성</DialogTitle>
                    </DialogHeader>
                    <div className="space-y-4 mt-4">
                      <div>
                        <label className="text-sm font-medium mb-2 block">태그</label>
                        <Select 
                          value={newPost.tag} 
                          onValueChange={(v: PostTag) => setNewPost({...newPost, tag: v})}
                        >
                          <SelectTrigger data-testid="select-tag">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="재고제보">재고제보</SelectItem>
                            <SelectItem value="득템인증">득템인증</SelectItem>
                            <SelectItem value="세일정보">세일정보</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div>
                        <label className="text-sm font-medium mb-2 block">제목</label>
                        <Input 
                          value={newPost.title}
                          onChange={(e) => setNewPost({...newPost, title: e.target.value})}
                          placeholder="제목을 입력하세요"
                          data-testid="input-title"
                        />
                      </div>
                      
                      {newPost.tag === '재고제보' && (
                        <Card className="p-4 bg-secondary/50">
                          <p className="text-sm font-medium mb-3 flex items-center gap-2">
                            <Package className="w-4 h-4" />
                            재고 정보
                          </p>
                          <div className="grid grid-cols-2 gap-3">
                            <Select 
                              value={newPost.outletId}
                              onValueChange={(v) => setNewPost({...newPost, outletId: v})}
                            >
                              <SelectTrigger data-testid="select-outlet">
                                <SelectValue placeholder="아울렛" />
                              </SelectTrigger>
                              <SelectContent>
                                {outlets?.map(o => (
                                  <SelectItem key={o.id} value={o.id}>{o.name}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <Select 
                              value={newPost.brand}
                              onValueChange={(v) => setNewPost({...newPost, brand: v})}
                            >
                              <SelectTrigger data-testid="select-brand">
                                <SelectValue placeholder="브랜드" />
                              </SelectTrigger>
                              <SelectContent>
                                {brands?.map(b => (
                                  <SelectItem key={b} value={b}>{b}</SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                            <Input 
                              placeholder="사이즈 (예: 270, M)"
                              value={newPost.size}
                              onChange={(e) => setNewPost({...newPost, size: e.target.value})}
                              data-testid="input-size"
                            />
                            <Input 
                              type="number"
                              placeholder="재고 수량"
                              value={newPost.stockQty || ""}
                              onChange={(e) => setNewPost({...newPost, stockQty: parseInt(e.target.value) || 0})}
                              data-testid="input-stock"
                            />
                          </div>
                        </Card>
                      )}

                      <div>
                        <label className="text-sm font-medium mb-2 block">내용</label>
                        <Textarea 
                          value={newPost.content}
                          onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                          placeholder="내용을 입력하세요"
                          rows={4}
                          data-testid="input-content"
                        />
                      </div>
                      <Button 
                        onClick={handleSubmitPost} 
                        className="w-full"
                        disabled={!newPost.title.trim() || !newPost.content.trim()}
                        data-testid="button-submit-post"
                      >
                        작성하기
                      </Button>
                    </div>
                  </DialogContent>
                </Dialog>
              </div>

              {selectedPost ? (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                >
                  <Button 
                    variant="ghost" 
                    onClick={() => setSelectedPost(null)}
                    className="mb-4"
                    data-testid="button-back"
                  >
                    ← 목록으로
                  </Button>
                  <Card className="p-6">
                    <div className="flex items-center gap-2 mb-3">
                      <Badge variant="outline" className={TAG_COLORS[selectedPost.tag]}>
                        {selectedPost.tag}
                      </Badge>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <User className="w-3 h-3" />
                        {selectedPost.author}
                      </span>
                      <span className="text-sm text-muted-foreground flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(selectedPost.createdAt)}
                      </span>
                    </div>
                    <h2 className="text-xl font-bold mb-4">{selectedPost.title}</h2>

                    {selectedPost.tag === '재고제보' && selectedPost.outletName && (
                      <Card className="p-4 bg-blue-500/5 border-blue-500/20 mb-4">
                        <div className="flex items-center gap-4 flex-wrap text-sm">
                          <span className="flex items-center gap-1">
                            <Store className="w-4 h-4 text-blue-600" />
                            {selectedPost.outletName}
                          </span>
                          {selectedPost.brand && (
                            <span className="flex items-center gap-1">
                              <TagIcon className="w-4 h-4 text-blue-600" />
                              {selectedPost.brand}
                            </span>
                          )}
                          {selectedPost.size && (
                            <Badge variant="secondary">{selectedPost.size}</Badge>
                          )}
                          {selectedPost.stockQty !== undefined && (
                            <span className="flex items-center gap-1 font-bold">
                              {selectedPost.stockQty <= 2 && <AlertTriangle className="w-4 h-4 text-orange-500" />}
                              재고 {selectedPost.stockQty}개
                            </span>
                          )}
                        </div>
                      </Card>
                    )}

                    <p className="text-foreground whitespace-pre-wrap mb-6">{selectedPost.content}</p>

                    <div className="border-t pt-4">
                      <h3 className="font-medium mb-4 flex items-center gap-2">
                        <MessageCircle className="w-4 h-4" />
                        댓글 {selectedPost.comments.length}
                      </h3>
                      
                      <div className="space-y-3 mb-4">
                        {selectedPost.comments.map(comment => (
                          <div key={comment.id} className="p-3 bg-secondary/50 rounded-lg">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-1">
                              <User className="w-3 h-3" />
                              {comment.author}
                              <Clock className="w-3 h-3 ml-2" />
                              {formatDate(comment.createdAt)}
                            </div>
                            <p className="text-sm">{comment.content}</p>
                          </div>
                        ))}
                      </div>

                      <div className="flex gap-2">
                        <Input 
                          value={newComment}
                          onChange={(e) => setNewComment(e.target.value)}
                          placeholder="댓글을 입력하세요"
                          onKeyDown={(e) => e.key === 'Enter' && handleSubmitComment()}
                          data-testid="input-comment"
                        />
                        <Button onClick={handleSubmitComment} data-testid="button-submit-comment">
                          <Send className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ) : (
                <div className="space-y-4">
                  {posts.length === 0 ? (
                    <Card className="p-8 text-center">
                      <MessageCircle className="w-12 h-12 mx-auto mb-4 text-muted-foreground/30" />
                      <p className="text-muted-foreground">아직 게시글이 없습니다.</p>
                      <p className="text-sm text-muted-foreground">첫 번째 글을 작성해보세요!</p>
                    </Card>
                  ) : (
                    posts.map((post, idx) => (
                      <motion.div
                        key={post.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Card 
                          className="p-4 cursor-pointer hover:bg-secondary/30 transition-colors"
                          onClick={() => setSelectedPost(post)}
                          data-testid={`post-${post.id}`}
                        >
                          <div className="flex items-start gap-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2 flex-wrap">
                                <Badge variant="outline" className={TAG_COLORS[post.tag]}>
                                  {post.tag}
                                </Badge>
                                <h3 className="font-medium">{post.title}</h3>
                              </div>
                              
                              {post.tag === '재고제보' && post.outletName && (
                                <div className="flex items-center gap-2 text-sm text-muted-foreground mb-2">
                                  <Store className="w-3 h-3" />
                                  {post.outletName}
                                  {post.brand && <span>· {post.brand}</span>}
                                  {post.size && <Badge variant="secondary" className="text-xs">{post.size}</Badge>}
                                </div>
                              )}

                              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                                <span className="flex items-center gap-1">
                                  <User className="w-3 h-3" />
                                  {post.author}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-3 h-3" />
                                  {formatDate(post.createdAt)}
                                </span>
                                <span className="flex items-center gap-1">
                                  <MessageCircle className="w-3 h-3" />
                                  {post.comments.length}
                                </span>
                              </div>
                            </div>
                          </div>
                        </Card>
                      </motion.div>
                    ))
                  )}
                </div>
              )}
            </TabsContent>

            <TabsContent value="chat">
              <Card className="p-4 bg-yellow-500/10 border-yellow-500/30 mb-4">
                <p className="text-sm text-yellow-700 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4" />
                  POC에서는 실시간 인프라 없이 채팅 UX만 시연합니다.
                </p>
              </Card>

              <Card className="flex flex-col h-[500px]">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.length === 0 ? (
                    <div className="flex items-center justify-center h-full text-muted-foreground">
                      <p>메시지를 입력해보세요!</p>
                    </div>
                  ) : (
                    messages.map((msg) => (
                      <div 
                        key={msg.id}
                        className={`flex ${msg.isMe ? 'justify-end' : 'justify-start'}`}
                      >
                        <div 
                          className={`
                            max-w-[70%] px-4 py-2 rounded-2xl
                            ${msg.isMe 
                              ? 'bg-primary text-primary-foreground rounded-br-sm' 
                              : 'bg-secondary rounded-bl-sm'}
                          `}
                        >
                          {!msg.isMe && (
                            <p className="text-xs font-medium mb-1">{msg.author}</p>
                          )}
                          <p className="text-sm">{msg.content}</p>
                          <p className="text-xs opacity-70 mt-1 text-right">
                            {formatDate(msg.createdAt)}
                          </p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
                
                <div className="border-t p-4 flex gap-2">
                  <Input 
                    value={chatInput}
                    onChange={(e) => setChatInput(e.target.value)}
                    placeholder="메시지를 입력하세요..."
                    onKeyDown={(e) => e.key === 'Enter' && handleSendChat()}
                    data-testid="input-chat"
                  />
                  <Button onClick={handleSendChat} data-testid="button-send-chat">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Checkbox } from '@/components/ui/checkbox'
import { Switch } from '@/components/ui/switch'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Separator } from '@/components/ui/separator'
import { useToast } from '@/hooks/use-toast'

const ExampleComponents = () => {
  const { toast } = useToast()
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: '',
    gender: '',
    bio: '',
    newsletter: false,
    notifications: false,
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    // Validasi sederhana
    if (!formData.fullName || !formData.email) {
      toast({
        variant: 'destructive',
        title: 'Error!',
        description: 'Nama lengkap dan email wajib diisi.',
      })
      return
    }

    // Tampilkan data yang disubmit
    console.log('Form submitted:', formData)
    toast({
      title: 'Success!',
      description: 'Form berhasil disubmit. Check console untuk melihat data.',
    })
  }

  return (
    <div className="mx-auto max-w-4xl space-y-8">
      {/* Form Registrasi Lengkap */}
      <Card>
        <CardHeader>
          <CardTitle>Form Registrasi User</CardTitle>
          <CardDescription>
            Contoh penggunaan semua komponen form: Input, Select, Textarea, Checkbox, Switch
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Text Input */}
            <div className="space-y-2">
              <Label htmlFor="fullName">
                Nama Lengkap <span className="text-destructive">*</span>
              </Label>
              <Input
                id="fullName"
                placeholder="Masukkan nama lengkap"
                value={formData.fullName}
                onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
              />
            </div>

            {/* Email Input */}
            <div className="space-y-2">
              <Label htmlFor="email">
                Email <span className="text-destructive">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="nama@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>

            {/* Phone Input */}
            <div className="space-y-2">
              <Label htmlFor="phone">Nomor Telepon</Label>
              <Input
                id="phone"
                type="tel"
                placeholder="08xx-xxxx-xxxx"
                value={formData.phone}
                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              />
            </div>

            <Separator />

            {/* Select Dropdown */}
            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="country">Negara</Label>
                <Select
                  value={formData.country}
                  onValueChange={(value) => setFormData({ ...formData, country: value })}
                >
                  <SelectTrigger id="country">
                    <SelectValue placeholder="Pilih negara" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="id">Indonesia</SelectItem>
                    <SelectItem value="my">Malaysia</SelectItem>
                    <SelectItem value="sg">Singapore</SelectItem>
                    <SelectItem value="th">Thailand</SelectItem>
                    <SelectItem value="ph">Philippines</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="gender">Jenis Kelamin</Label>
                <Select
                  value={formData.gender}
                  onValueChange={(value) => setFormData({ ...formData, gender: value })}
                >
                  <SelectTrigger id="gender">
                    <SelectValue placeholder="Pilih jenis kelamin" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="male">Laki-laki</SelectItem>
                    <SelectItem value="female">Perempuan</SelectItem>
                    <SelectItem value="other">Lainnya</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Separator />

            {/* Textarea */}
            <div className="space-y-2">
              <Label htmlFor="bio">Bio / Tentang Anda</Label>
              <Textarea
                id="bio"
                placeholder="Ceritakan sedikit tentang diri Anda..."
                rows={5}
                value={formData.bio}
                onChange={(e) => setFormData({ ...formData, bio: e.target.value })}
              />
              <p className="text-sm text-muted-foreground">{formData.bio.length} / 500 karakter</p>
            </div>

            <Separator />

            {/* Checkbox */}
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <Checkbox
                  id="newsletter"
                  checked={formData.newsletter}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, newsletter: checked as boolean })
                  }
                />
                <div className="space-y-1">
                  <Label htmlFor="newsletter" className="cursor-pointer font-medium">
                    Subscribe ke Newsletter
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Dapatkan update terbaru langsung ke email Anda
                  </p>
                </div>
              </div>

              {/* Switch */}
              <div className="flex items-center justify-between rounded-lg border p-4">
                <div className="space-y-0.5">
                  <Label htmlFor="notifications" className="text-base">
                    Push Notifications
                  </Label>
                  <p className="text-sm text-muted-foreground">
                    Aktifkan notifikasi push di browser
                  </p>
                </div>
                <Switch
                  id="notifications"
                  checked={formData.notifications}
                  onCheckedChange={(checked) =>
                    setFormData({ ...formData, notifications: checked })
                  }
                />
              </div>
            </div>

            <Separator />

            {/* Submit Buttons */}
            <div className="flex justify-end gap-4">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setFormData({
                    fullName: '',
                    email: '',
                    phone: '',
                    country: '',
                    gender: '',
                    bio: '',
                    newsletter: false,
                    notifications: false,
                  })
                  toast({
                    title: 'Form direset',
                    description: 'Semua field telah dikosongkan.',
                  })
                }}
              >
                Reset
              </Button>
              <Button type="submit">Submit Form</Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {/* Preview Data */}
      <Card>
        <CardHeader>
          <CardTitle>Preview Data Form</CardTitle>
          <CardDescription>Data yang diinput di form akan tampil di sini</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <div className="grid grid-cols-2 gap-2">
              <span className="font-medium">Nama Lengkap:</span>
              <span>{formData.fullName || '-'}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="font-medium">Email:</span>
              <span>{formData.email || '-'}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="font-medium">Telepon:</span>
              <span>{formData.phone || '-'}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="font-medium">Negara:</span>
              <span>{formData.country || '-'}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="font-medium">Jenis Kelamin:</span>
              <span>{formData.gender || '-'}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="font-medium">Bio:</span>
              <span>{formData.bio || '-'}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="font-medium">Newsletter:</span>
              <span>{formData.newsletter ? 'Ya' : 'Tidak'}</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <span className="font-medium">Notifications:</span>
              <span>{formData.notifications ? 'Aktif' : 'Tidak Aktif'}</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

export default ExampleComponents

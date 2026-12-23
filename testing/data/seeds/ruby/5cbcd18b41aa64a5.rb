module CMTblM
  def method_missing(name, *) = :mm
  100.times { |i| class_eval "def m#{i} = #{i}" }
end
module CMTblR
  refine(CMTblM) { def m0 = -1 }
end
module CMTblCalls
  class_eval "def self.present(o) = [#{100.times.map { |i| "o.m#{i}" }.join(", ")}]"
  class_eval "def self.missing(o) = [#{20.times.map { |i| "o.nope#{i}" }.join(", ")}]"
end
classes = Ractor.make_shareable(Array.new(1000) { Class.new { include CMTblM } })
rs = 6.times.map do |k|
  Ractor.new(classes, k) do |classes, k|
    classes.all? do |c|
      o = c.new
      case k % 3
      when 0 then CMTblCalls.present(o) == (0...100).to_a
      when 1 then CMTblCalls.missing(o).all?(:mm)
      when 2 then o.m0 == 0
      end
    end
  end
end
rs.map(&:value)

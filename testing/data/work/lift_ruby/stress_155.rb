class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
v1 = 0
Object.define_method(:f_2) do |*|
    v3 = ->(*) do
        return v1
    end
    v1 = 5
    v12 = StandardError.new(method(:f_2))
    puts(v12)
    v23 = nil
    v6 = v3.call()
    return v6
end
v8 = f_2()
begin
    raise(__thrown(v8))
rescue Exception => v15
    v12 = StandardError.new(method(:f_2))
    puts(v12)
    v23 = nil
    puts(v23)
end
puts(v1)

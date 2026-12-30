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
def __caught(error)
    SeqThrown === error ? error.value : error
end
v2 = nil
return
def late_1(v7 = nil, *v8)
    Object.define_method(:inner_9) do |*|
        puts("done")
        v47 = nil
        v10 = (v7.to_s + v47.to_s)
        return v10
        begin
            v36 = StandardError.new("boom")
            raise(__thrown(v36))
            v39 = nil
            raise(v39)
        rescue StandardError, SystemStackError => v55
            v55 = __caught(v55)
        end
    end
    v12 = inner_9()
    return v12
end
v4 = late_1(1)
puts(v4)
v2 = 10
puts(v4)
v36 = StandardError.new("boom")
v20 = late_1(*v36)
puts(v20)

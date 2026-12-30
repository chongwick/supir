class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
def __copy(value)
    Array === value || Hash === value ? value.dup : value
end
def __thrown(value)
    Exception === value || (Class === value && value <= Exception) ? value : SeqThrown.new(value)
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v1 = 1
v2 = __copy(v1)
puts(v2)
v14 = nil
puts(v14)
begin
    v12 = nil
    raise(__thrown(v12))
    raise(__thrown(v1))
rescue StandardError, SystemStackError => v22
    v22 = __caught(v22)
end
v1 = (v14 + v12)
v1 = ""
puts(v12, v1)

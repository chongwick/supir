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
def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v10 = nil
v1 = ""
v2 = 2
v3 = ->(*) do
    v4 = __copy(v1)
    v22 = StandardError.new(5)
    v4 = (v4 + v22)
    begin
        return
        v10 = (v10 - 1 rescue __num(v10) - 1)
        v17 = v10
    rescue StandardError, SystemStackError => v40
        v40 = __caught(v40)
    end
    v9 = (v2.respond_to?(:call) ? v2.call() : nil)
    v19 = (v9 < 3)
    v2 = __copy(v19)
    return v17
end
v9 = (v2.respond_to?(:call) ? v2.call() : nil)
puts(v9, v1, "again")
v10 = nil
v22 = StandardError.new(5)
if v22
    raise(0)
    while true
        break
        v10 = (v10 - 1 rescue __num(v10) - 1)
        v17 = v10
        break unless v17
        if nil
            redo
        end
        v19 = (v9 < 3)
        v19 -= 1
    end
end

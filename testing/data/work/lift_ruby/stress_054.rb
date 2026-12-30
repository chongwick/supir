class SeqThrown < StandardError
    attr_reader :value
    def initialize(value)
        @value = value
        super("thrown value")
    end
end
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
def __append(object, value)
    if Hash === object
        object[(object.keys.grep(Integer).max || -1) + 1] = value
    elsif object.respond_to?(:<<)
        object << value
    end
    value
rescue *SEQ_TOLERATED
    value
end
def __caught(error)
    SeqThrown === error ? error.value : error
end
v1 = []
v38 = (6 <= 1)
if v38
    v39 = 1
end
v2 = 0
while __php_true(5)
    v36 = nil
    v36 = (v36 + 1 rescue __num(v36) + 1)
    begin
        break
        v21 = 4
        sw_10 = case v36
        when 0 then 0
        else 1
        end
        while true
            if sw_10 <= 0
                nxt_3 = true
                break
            end
            if sw_10 <= 1
                v15 = __append((v1 ||= []), v2)
            end
            break
        end
        if nxt_3
            nxt_3 = false
            next
        end
    rescue StandardError, SystemStackError => v17
        v17 = __caught(v17)
        break
        v39 = (v21 * 0 rescue __php_op(:*, v21, 0))
    end
    v17 = (v17 + 1 rescue __num(v17) + 1)
end
puts(v1)

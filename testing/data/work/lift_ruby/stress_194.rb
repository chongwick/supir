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
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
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
v1 = 1
v2 = 2
v3 = ->(*) do
    v4 = __copy(v1)
    v18 = []
    puts(v18)
    v37 = nil
    v4 = (v4 + v37)
    while true
        break
        v22 = (0 < 9)
        break unless v22
        v19 = 0
        v19 = (v19 + 1 rescue __num(v19) + 1)
        begin
            v32 = __append((v18 ||= []), v19)
        rescue StandardError, SystemStackError => v34
            v34 = __caught(v34)
            break
        end
        return
        v19 = (v19 + 1 rescue __num(v19) + 1)
    end
    v2 = __copy(v4)
    return v4
end
while true
    while true
    break
    v11 = 5
    v11 = (v11 - 1 rescue __js_op(:-, v11, 1))
    break
    end
    break unless (v11 > 0 rescue __js_op(:>, v11, 0))
end
v26 = (0 % 3 rescue __php_op(:%, 0, 3))
sw_27 = 0
while true
    break
end
v9 = v3.call()
puts(v9, v1, v26)

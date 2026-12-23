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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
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
v28 = nil
def run_101(*)
    v103 = (-Float::INFINITY)
    return v103
end
v1 = []
v2 = Float::NAN
while true
    Object.define_method(:hot_77) do |v78 = nil, v79 = nil, *|
        return v28
    end
    while true
        nxt_3 = true
        break
        v56 = nil
        v38 = __js_try(:<, v56, Float::EPSILON)
        break unless v38
        v40 = (0 == 2)
        if v40
            nxt_3 = true
            break
        else
            v45 = (0 > 3)
            if v45
                brk_3 = true
                break
            end
        end
        v35 = 0
        v35 = (v35 + 1 rescue __num(v35) + 1)
    end
    if brk_3
        brk_3 = false
        break
    end
    if nxt_3
        nxt_3 = false
        next
    end
    while true
        v15 = __append((v1 ||= []), v2)
        break
        v9 = (v2 % 2 rescue __php_op(:%, v2, 2))
        case v9
            when 0
                next
        end
        v25 = (0 < 10)
        break unless v25
        v54 = (1..4)
        v63 = v54.each() do |v56|
            v5 = (v2 < 9 rescue __php_op(:<, v2, 9))
            if v5
                next 0
            end
            v51 = 0
            v51 = (v51 + 1)
        end
        v21 = 0
        v21 = (v21 + v63 rescue __js_op(:+, v21, v63))
        v27 = method(:run_101)
        v22 = 0
        v28 = v22
        v22 = (v22 + 1 rescue __num(v22) + 1)
    end
    v5 = (v2 < 9 rescue __php_op(:<, v2, 9))
    break unless v5
    v2 = (v2 + 1 rescue __num(v2) + 1)
    v64 = 3
    return
    begin
    rescue StandardError, SystemStackError => v110
        v110 = __caught(v110)
    end
    v2 = (v2 + 1 rescue __num(v2) + 1)
end
puts(v1)

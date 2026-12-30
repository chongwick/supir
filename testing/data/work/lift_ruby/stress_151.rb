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
v33 = nil
v1 = 0
v2 = 0
while true
    v45 = nil
    v5 = (v45 < 3)
    break unless v5
    begin
        v1 += 1
        v7 = v1
        v47 = (v45 <= 1 rescue __js_op(:<=, v45, 1))
        if v47
            begin
                v31 = (0 % v5 rescue __php_op(:%, 0, v5))
                sw_32 = case v31
                when (v33 = 0) then 0
                else 1
                end
                while true
                    if sw_32 <= 0
                        nxt_3 = true
                        break
                    end
                    if sw_32 <= 1
                        v23 = []
                        v37 = __append((v23 ||= []), (-9223372036854775808))
                    end
                    break
                end
                if nxt_3
                    nxt_3 = false
                    next
                end
            rescue StandardError, SystemStackError => v71
                v71 = __caught(v71)
            end
            v48 = 1
        end
        break
        v66 = "hello #{"world"} x#{Float::NAN}"
        puts(v66)
        v67 = nil
        v23 = []
        v9 = (v67 < v23)
        if v9
            v12 = StandardError.new("again")
            raise(v12)
        end
    rescue StandardError => v69
    end
    v53 = (v7 - 1 rescue __php_op(:-, v7, 1))
    if v53
        redo
    end
    puts(1)
    v63 = nil
    v63 += 1
end
puts(3)
